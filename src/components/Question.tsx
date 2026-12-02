import { useState, type ChangeEvent } from "react";
import type { Question } from "../questions";

type QuestionProps = {
  currentQuestion: Question;
  onRadioClick: (questionId: number, answerId: string) => void;
};

export default function Question(props: QuestionProps) {
  const { currentQuestion, onRadioClick } = props;

  const { id: questionId, question, answers } = currentQuestion;
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleOptionChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      setSelectedOption(event.target.value);
      onRadioClick(questionId, event.target.value);
    }
  };

  return (
    <div className="field">
      <label className="label">{`${questionId}. ${question}`}</label>
      <div className="field-body">
        <div className="control radio-list">
          {answers.map((answer) => {
            const { id: answerId, text } = answer;

            return (
              <label className="radio" key={`q${questionId}_a${answerId}`}>
                <input
                  id={`question_${questionId}_answer_${answerId}`}
                  type="radio"
                  value={answerId}
                  checked={selectedOption === answerId}
                  onChange={handleOptionChange}
                  name={`question_${questionId}`}
                />
                {`${answerId}. ${text}`}
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
