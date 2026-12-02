import type { Metadata } from 'next';
import EnterpriseClient from '@/components/enterprise/EnterpriseClient';
import { DEFAULT_OG_IMAGE } from '@/lib/seo';

const TITLE = 'Enterprise AI Operations';
const DESCRIPTION =
  'AI operations for the enterprise: governed AI agents, approval gates, role-based permissions, audit trails, MCP and A2A integrations, and n8n workflow deployment.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/enterprise',
  },
  openGraph: {
    type: 'website',
    title: `${TITLE} | Aivory`,
    description: DESCRIPTION,
    url: '/enterprise',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${TITLE} | Aivory`,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function EnterprisePage() {
  return <EnterpriseClient />;
}
