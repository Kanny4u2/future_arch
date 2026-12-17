/** Book review: a neutral reading of a book relevant to the work, cover on one side, the review on the other. */
export default function Publication() {
  return (
    <section className="pub" id="publication" aria-labelledby="pub-title">
      <div className="container pub-grid">
        <figure className="pub-cover reveal">
          <img
            src="/images/theme/book-from-ambition-to-action.webp"
            alt="Cover of From Ambition to Action by Khurram Farid Bargatt and Dr Ayesha Batool"
            width="800"
            height="1000"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div className="pub-text">
          <p className="eyebrow reveal">Book review</p>
          <h2 id="pub-title" className="heading-section reveal d1">
            From Ambition <span className="accent">to Action</span>
          </h2>
          <p className="pub-sub reveal d1">
            COP28–COP30 and the Implementation Challenge: Finance, Power and National Pathways for Climate Action
          </p>
          <p className="text-lead reveal d2">
            The book compares the outcomes of COP28, COP29 and COP30 and asks why pledges stall before they reach the
            ground. Its answer runs through finance, political power and each country&apos;s own pathway, with Pakistan as
            a worked case.
          </p>
          <p className="text-body pub-review reveal d2">
            For anyone working on housing in climate-exposed, low-income places, the useful part is the gap it names
            between what is agreed at summits and what national budgets and institutions can actually deliver.
          </p>

          <dl className="pub-authors reveal d2">
            <div>
              <dt>Dr Ayesha Batool</dt>
              <dd>Co-author</dd>
            </div>
            <div>
              <dt>Khurram Farid Bargatt</dt>
              <dd>Co-author</dd>
            </div>
          </dl>

          <p className="text-small pub-note reveal d3">
            Disclosure: Dr Ayesha Batool is FutureARCH&apos;s Senior Sustainability Consultant and Certifications Lead.
          </p>
        </div>
      </div>
    </section>
  );
}
