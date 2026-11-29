import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import Navbar from "@/components/home/Navbar"
import Footer from "@/components/Footer"
import { ApplicationForm } from "@/components/careers/ApplicationForm"
import { getVacancy } from "@/lib/careers-api"

type Props = { params: Promise<{ id: string }> }

export const dynamic = "force-dynamic"

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const vacancy = await getVacancy(id)
  return {
    title: vacancy ? `Apply: ${vacancy.title}` : "Position not found",
    // A form page has nothing to rank; the vacancy page is the one to index.
    robots: { index: false, follow: true },
    alternates: { canonical: `/careers/${id}/apply` },
  }
}

export default async function ApplyPage({ params }: Props) {
  const { id } = await params
  const vacancy = await getVacancy(id)
  if (!vacancy) notFound()

  return (
    <div className="flex min-h-screen flex-col bg-[#050505] font-manrope">
      <Navbar />
      <main
        className="flex-1 bg-[#E4E6E8] px-6 pb-24 pt-32 text-[#11110f] md:pb-36 md:pt-40"
        style={{
          fontWeight: 300,
          background: "linear-gradient(to bottom, #050505 0, #050505 64px, #E4E6E8 64px, #E4E6E8 100%)",
        }}
      >
        <div className="mx-auto max-w-3xl">
          <Link href={`/careers/${vacancy.id}`} className="text-sm text-black/60 hover:text-black">
            &larr; Back to the role
          </Link>
          <h1 className="mb-10 mt-6 text-[36px] font-light leading-[1.1] tracking-[-0.025em] md:text-[52px]">
            {vacancy.title}
          </h1>
          <ApplicationForm vacancyId={vacancy.id} />
        </div>
      </main>
      <Footer />
    </div>
  )
}
