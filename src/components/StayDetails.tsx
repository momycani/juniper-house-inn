import { useState } from "react";

const stayHighlights = [
  {
    label: "Check-In",
    value: "3:00 PM – 7:00 PM",
    description: "Later arrivals can be arranged in advance.",
  },
  {
    label: "Check-Out",
    value: "By 11:00 AM",
    description: "Slow mornings encouraged. Late checkout may be available.",
  },
  {
    label: "Parking",
    value: "Complimentary",
    description: "One on-site parking space is included with each room.",
  },
  {
    label: "Quiet Hours",
    value: "10:00 PM – 7:00 AM",
    description: "So every guest can enjoy a peaceful and restorative stay.",
  },
];

const frequentlyAskedQuestions = [
  {
    question: "What is included with my stay?",
    answer:
      "Every reservation includes daily continental breakfast, complimentary Wi-Fi, on-site parking, lake access, use of the garden hot tub, and access to the porch and patio.",
  },
  {
    question: "What is the cancellation policy?",
    answer:
      "Reservations may be canceled without charge up to seven days before arrival. Cancellations made within seven days of arrival may be charged for the first night.",
  },
  {
    question: "Can you accommodate dietary needs?",
    answer:
      "Yes. Gluten-free, dairy-free, and vegetarian breakfast options are available with advance notice. Please include dietary needs with your reservation inquiry.",
  },
  {
    question: "Are pets permitted?",
    answer:
      "Juniper House does not currently accommodate pets. Trained service animals are welcomed in accordance with applicable requirements.",
  },
  {
    question: "When is the garden hot tub available?",
    answer:
      "The garden hot tub is available daily from 8:00 AM until 10:00 PM. Guests may reserve private 30-minute evening sessions during check-in.",
  },
  {
    question: "Do you offer early check-in or late checkout?",
    answer:
      "Early arrival and late checkout depend on room availability. We are happy to hold luggage and help guests enjoy the property before or after their scheduled stay.",
  },
];

function StayDetails() {
  const [openQuestionIndex, setOpenQuestionIndex] = useState<number | null>(0);

  function toggleQuestion(index: number) {
    setOpenQuestionIndex((currentIndex) =>
      currentIndex === index ? null : index,
    );
  }

  return (
    <section className="stay-details-section" id="stay-details">
      <div className="stay-details-heading">
        <p className="section-eyebrow">Before You Arrive</p>

        <h2>A few helpful details for a beautifully easy stay.</h2>

        <p>
          We keep things simple, comfortable, and clear so you can spend less
          time planning and more time enjoying Juniper House.
        </p>
      </div>

      <div className="stay-details-layout">
        <div className="stay-highlights">
          {stayHighlights.map((highlight) => (
            <article className="stay-highlight-card" key={highlight.label}>
              <p>{highlight.label}</p>
              <h3>{highlight.value}</h3>
              <span>{highlight.description}</span>
            </article>
          ))}
        </div>

        <div className="faq-wrapper">
          <p className="faq-eyebrow">Frequently Asked Questions</p>

          <div className="faq-list">
            {frequentlyAskedQuestions.map((item, index) => {
              const isOpen = openQuestionIndex === index;
              const answerId = `faq-answer-${index}`;
              const buttonId = `faq-question-${index}`;

              return (
                <article
                  className={isOpen ? "faq-item faq-item-open" : "faq-item"}
                  key={item.question}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => toggleQuestion(index)}
                    >
                      <span>{item.question}</span>

                      <span className="faq-symbol" aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                  </h3>

                  <div
                    className="faq-answer"
                    id={answerId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                  >
                    <p>{item.answer}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default StayDetails;