import { useRef, useState, type ChangeEvent, type MouseEvent } from "react";
import isEmail from "validator/es/lib/isEmail";
import emailsjs from "@emailjs/browser";

import "./App.css";

import Navbar from "./components/Navbar";
import Question from "./components/Question";

import { questions } from "./questions";

type EmailStatus = "N/A" | "Success" | "Failure";

const Values = {
  A: "Trust",
  B: "Zeal",
  C: "Simplicity",
  D: "Compassion",
  E: "Humility",
};

function App() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [emailStatus, setEmailStatus] = useState<boolean>(false);
  const [responses, setResponses] = useState<string[]>(
    new Array(questions.length).fill(""),
  );
  const [validSubmission, setValidSubmission] = useState<boolean>(false);
  const [submissionStatus, setSubmissionStatus] = useState<boolean>(false);
  const [emailSentStatus, setEmailSentStatus] = useState<EmailStatus>("N/A");

  const formRef = useRef<HTMLFormElement>(null);

  const hasMissingResponse = responses.some((res) => res === "");
  const isValidEmail = isEmail(email);
  if (!hasMissingResponse !== submissionStatus) {
    setSubmissionStatus(true);
  }
  if (isValidEmail !== emailStatus) {
    setEmailStatus(true);
  }
  const currentSubmissionValid = !hasMissingResponse && isValidEmail;
  if (currentSubmissionValid && currentSubmissionValid !== validSubmission) {
    setValidSubmission(true);
  } else if (
    !currentSubmissionValid &&
    currentSubmissionValid !== validSubmission
  ) {
    setValidSubmission(false);
  }

  const handleNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  const handleEmailChange = (event: ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  const onRadioClick = (questionId: number, answerId: string) => {
    setResponses((prevResponses) =>
      prevResponses.map((response, index) =>
        index === questionId - 1 ? answerId : response,
      ),
    );
  };

  const submitQuiz = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();

    const mostCommonResponse = responses
      .sort(
        (a, b) =>
          responses.filter((v) => v === a).length -
          responses.filter((v) => v === b).length,
      )
      .pop();
    const xaverianValue = Values[mostCommonResponse as keyof typeof Values];
    const templateParams = {
      student_name: name,
      student_email: email,
      student_value: xaverianValue,
    };

    emailsjs
      .send("service_mlfy6ju", "template_yecfpx8", templateParams, {
        publicKey: "EKqFVGNWi1tTPNLBX",
      })
      .then(
        () => {
          setEmailSentStatus("Success");
        },
        () => {
          setEmailSentStatus("Failure");
        },
      );
  };

  return (
    <>
      <Navbar />
      <section className="section">
        <form ref={formRef}>
          <div className="field">
            <label className="label">What is your name?</label>
            <div className="control">
              <input
                className="input"
                type="text"
                name="student_name"
                value={name}
                onChange={handleNameChange}
              />
            </div>
          </div>

          <div className="field">
            <label className="label">What is your email?</label>
            <div className="control">
              <input
                className="input"
                type="email"
                required={true}
                name="student_email"
                value={email}
                onChange={handleEmailChange}
              />
            </div>
          </div>

          {questions.map((question, index) => (
            <Question
              key={`ques_${index}`}
              currentQuestion={question}
              onRadioClick={onRadioClick}
            />
          ))}

          <div className="field">
            <div className="control">
              <button
                type="submit"
                className="button is-primary has-text-white"
                disabled={!validSubmission}
                onClick={submitQuiz}
              >
                Submit Choices
              </button>
              {!submissionStatus && (
                <p className="has-text-danger">
                  Please make sure you respond to every question
                </p>
              )}
              {!emailStatus && (
                <p className="has-text-danger">
                  Please make sure you enter a valid email
                </p>
              )}
              {emailSentStatus === "Success" && (
                <p className="has-text-success">
                  Email sent, please save your responses to be safe
                </p>
              )}
              {emailSentStatus === "Failure" && (
                <p className="has-text-danger">
                  Something went wrong submitting your responses, please reach
                  out to your teacher
                </p>
              )}
            </div>
          </div>
        </form>
      </section>
    </>
  );
}

export default App;
