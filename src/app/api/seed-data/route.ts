import { blockDefaults } from '@/lib/block-defaults'
import * as content from '@/lib/content'
import {
  aboutTimeline,
  aboutValues,
  applySteps,
  calculatorNotes,
  disclaimerClauses,
  partnerTracks,
  platformCapabilities,
  platformSnippet,
  securityCertifications,
  securityControls,
  servicePlans,
} from '@/lib/pages'
import * as site from '@/lib/site'

/**
 * Data awal untuk skrip seed CMS.
 *
 * CMS dulu meng-import berkas-berkas ini langsung lewat alias lintas folder.
 * Disajikan sebagai JSON, kopling itu hilang: CMS cukup tahu ALAMAT frontend,
 * bukan letaknya di disk.
 *
 * Isinya sengaja data mentah yang sama, bukan bentuk yang sudah disesuaikan
 * untuk Payload. Penyesuaian bentuk adalah urusan CMS — endpoint ini tidak
 * boleh perlu tahu apa pun tentang skema block di seberang.
 */

export const dynamic = 'force-dynamic'

const CMS_ORIGIN = process.env.NEXT_PUBLIC_CMS_URL ?? 'http://localhost:3001'

export function GET(): Response {
  return Response.json(
    {
      blockDefaults,
      content: {
        advantages: content.advantages,
        authors: content.authors,
        awards: content.awards,
        caseStudies: content.caseStudies,
        categories: content.categories,
        creditTiers: content.creditTiers,
        documentGroups: content.documentGroups,
        faqs: content.faqs,
        fxRates: content.fxRates,
        loanCategories: content.loanCategories,
        locations: content.locations,
        onboardingSteps: content.onboardingSteps,
        securityProtocols: content.securityProtocols,
        team: content.team,
        techStack: content.techStack,
        transactions: content.transactions,
      },
      pages: {
        aboutTimeline,
        aboutValues,
        applySteps,
        calculatorNotes,
        disclaimerClauses,
        partnerTracks,
        platformCapabilities,
        platformSnippet,
        securityCertifications,
        securityControls,
        servicePlans,
      },
      site: {
        benefits: site.benefits,
        footerNav: site.footerNav,
        heroStats: site.heroStats,
        integrations: site.integrations,
        mainNav: site.mainNav,
        megaMenu: site.megaMenu,
        posts: site.posts,
        services: site.services,
        site: site.site,
        testimonials: site.testimonials,
        trustIndicators: site.trustIndicators,
      },
    },
    { headers: { 'Access-Control-Allow-Origin': CMS_ORIGIN } },
  )
}
