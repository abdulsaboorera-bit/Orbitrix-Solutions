import React, { useId, useState } from 'react';
import './Questions.css';

export default function Questions({ items, openFirst = false }) {
  const prefix = useId();
  const [openQuestion, setOpenQuestion] = useState(openFirst ? items[0]?.question : null);
  return (
    <div className="orbit-questions">
      {items.map(({ question, answer }, index) => {
        const active = openQuestion === question;
        const id = prefix + '-' + index;
        return (
          <div className="orbit-question" key={question}>
            <h3>
              <button type="button" id={id} aria-expanded={active} aria-controls={id + '-answer'}
                onClick={() => setOpenQuestion(active ? null : question)}>
                {question}
                <span aria-hidden="true" />
              </button>
            </h3>
            <div className="orbit-answer" id={id + '-answer'} aria-hidden={!active} inert={!active}>
              <div><p>{answer}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
