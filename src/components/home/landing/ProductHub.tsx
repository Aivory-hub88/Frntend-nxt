/* eslint-disable @next/next/no-img-element */
import h from './productHub.module.css';

// Icons are built by scripts/app-icons/build.mjs.
type Product = { name: string; icon: string; href?: string };

// Only products people can use today. The ones without a public page yet
// (Suite apps and CRM) are shown without a link.
const ROWS: Product[][] = [
  [
    { name: 'Suite', icon: '/app-icons/suite.webp' },
    { name: 'Mail', icon: '/app-icons/mail.webp', href: '/product/mail' },
    { name: 'Calendar', icon: '/app-icons/calendar.svg' },
    { name: 'Sheet', icon: '/app-icons/sheet.svg' },
    { name: 'Paper', icon: '/app-icons/paper.svg' },
  ],
  [
    { name: 'PDF', icon: '/app-icons/pdf.svg' },
    { name: 'CRM', icon: '/app-icons/crm.svg' },
    { name: 'Workspace', icon: '/app-icons/workspace.svg?v=2', href: '/product/workspace' },
    { name: 'Cervo agents', icon: '/app-icons/cervo.svg', href: '/product/agents' },
    { name: 'Workflows', icon: '/app-icons/workflows.svg', href: '/product/workflow#builder' },
    { name: 'Console', icon: '/app-icons/console.svg', href: '/product/workflow#console' },
  ],
  [
    { name: 'Aether', icon: '/app-icons/aether.svg', href: '/product/strategy' },
    { name: 'Diagnostic', icon: '/app-icons/diagnostic.svg', href: '/product/strategy#analysis' },
    { name: 'Blueprint', icon: '/app-icons/blueprint.svg', href: '/product/strategy#blueprint' },
    { name: 'Roadmap', icon: '/app-icons/roadmap.svg', href: '/product/strategy#roadmap' },
    { name: 'Integrations', icon: '/app-icons/integrations.svg', href: '/product/workflow#integrations' },
  ],
];

function Tile({ name, icon, href }: Product) {
  const inner = (
    <>
      <img src={icon} alt="" width={60} height={60} className={h.icon} />
      <span>{name}</span>
    </>
  );
  return href ? (
    <a href={href} className={h.tile}>
      {inner}
    </a>
  ) : (
    <div className={h.tile}>{inner}</div>
  );
}

/** Staggered rows of product tiles that fade out into empty tiles at both edges. */
export default function ProductHub() {
  return (
    <ul className={h.hub} aria-label="Aivory products">
      {ROWS.map((row, i) => (
        <li key={i} className={h.row}>
          <i className={h.ghost} aria-hidden="true" />
          <ul className={h.tiles}>
            {row.map((product) => (
              <li key={product.name}>
                <Tile {...product} />
              </li>
            ))}
          </ul>
          <i className={h.ghost} aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}
