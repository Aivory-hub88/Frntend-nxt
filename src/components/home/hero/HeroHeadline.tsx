/* eslint-disable @next/next/no-img-element */
import styles from './HeroOrbit.module.css';

const PRODUCTS = ['suite.webp?v=3', 'mail.webp', 'paper.svg', 'sheet.svg', 'calendar.svg', 'workflows.svg', 'cervo.svg'];

/**
 * The hero headline with product marks set between the words.
 *
 * The marks are decoration: the images have no alt text and the Compass card
 * draws its two lines from CSS, so the heading's text stays the sentence alone.
 */
export default function HeroHeadline({ lines }: { lines: readonly [string, string] }) {
  // "One platform | to run | your business" comes from the first line of copy.
  const words = lines[0].split(' ');
  const [lead, verb, object] = [words.slice(0, 2), words.slice(2, 4), words.slice(4)].map((w) => w.join(' '));

  return (
    <h1 className={styles.h}>
      <span className="sr-only">Aivory: </span>
      <span className={styles.hLine}>
        {lead}{' '}
        <span className={styles.products} aria-hidden="true">
          {PRODUCTS.map((icon) => (
            <img key={icon} src={`/app-icons/${icon}`} alt="" />
          ))}
        </span>{' '}
        {verb}
      </span>{' '}
      <span className={styles.hLine}>
        {object}{' '}
        <span className={styles.compass} aria-hidden="true">
          <img src="/app-icons/compass.svg?v=2" alt="" />
          <span data-name="Compass" data-note="71% of target" />
        </span>
      </span>{' '}
      <span className={styles.hLine}>
        {lines[1]}{' '}
        <img className={styles.privacy} src="/app-icons/privacy.svg" alt="" />
      </span>
    </h1>
  );
}
