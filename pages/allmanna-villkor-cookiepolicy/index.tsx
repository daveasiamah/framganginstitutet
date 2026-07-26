import React from "react"
import { useRouter } from "next/router"

import Layout from "@/components/Layout"
import Title from "@/components/parts/Title"

import BlurCircle from "@/components/graphic/BlurCircle"
import LineGraphic from "@/components/graphic/LineGraphic"
import ShieldBadge from "@/components/graphic/ShieldBadge"
import UserBadge from "@/components/graphic/UserBadge"
import ScrollReveal from "@/components/transition/ScrollReveal"

import en from "@/locales/en"
import sv from "@/locales/sv"
import RichTextRenderer from "@/utils/RichTextRenderer"
import { getContentfulEntryById } from "@/utils/contentful"

type Props = {
  entryFields: Record<string, any> | null
}

function renderContent(value: any) {
  console.log("Rendering content:", value) // Debugging log
  if (!value) {
    return null
  }

  if (typeof value === "string") {
    return <p>{value}</p>
  }

  if (typeof value === "object") {
    if (value.nodeType) {
      return <RichTextRenderer richText={value} />
    }

    if (Array.isArray(value)) {
      return value.map((item, index) => (
        <div key={index} className="mt-4">
          {renderContent(item)}
        </div>
      ))
    }

    return (
      <pre className="whitespace-pre-wrap break-words bg-white p-4 rounded-lg text-sm text-[#1F2937]">
        {JSON.stringify(value, null, 2)}
      </pre>
    )
  }

  return <span>{String(value)}</span>
}

export default function TOS({ entryFields }: Props) {
  const router = useRouter()
  const { locale } = router
  const t = locale === "en" ? en : sv

  const pageTitle = entryFields?.title || "Användarvillkor"
  const content =
    entryFields?.allmannavillkor ||
    entryFields?.body ||
    entryFields?.terms ||
    entryFields?.content ||
    entryFields?.termsOfService ||
    entryFields?.description ||
    null

  return (
    <Layout headTitle={pageTitle}>
      <section className="relative py-8 lg:py-12 mb-12 lg:mb-16">
        <BlurCircle positionClassName="left-[-12rem] top-20" size="lg" />
        <LineGraphic
          positionClassname="right-[-15rem] lg:right-[-14rem] 2xl:right-[-12rem] top-[1rem] lg:top-[-30px]"
          className="svg-primary"
        />
        <ShieldBadge positionClassName="top-[1rem] left-[-1rem] lg:top-[6rem] lg:left-[8rem]" />
        <UserBadge positionClassName="top-[1rem] right-[-1rem] lg:top-[4rem] lg:right-[16rem]" />

        <ScrollReveal>
          <Title
            blackText={"Köpvillkor & "}
            blueText={"Integritetspolicy"}
            className="mx-auto text-center"
          />
        </ScrollReveal>
      </section>

      <section className="relative flex flex-col lg:flex-row gap-10 justify-between mb-12 lg:mb-16">
        <div className="section__content container flex flex-col space-y-[28px] font-geist">
          {/* {content ? (
            // renderContent(content) 
            <div>There is content to display</div>
          ) : ( */}
          <div className="font-geist">
            <h2 className="text-xl font-bold font-geist leading-[32px]">
              Allmänt
            </h2>
            <p className="font-geist">
              Framgångsinstitutet erbjuder moderna onlineutbildningar på distans
              inom efterfrågade kompetensområden för privatpersoner, företag och
              organisationer. Genom att köpa eller anmäla dig till en utbildning
              godkänner du våra villkor och vår integritetspolicy. Vi reserverar
              oss för eventuella fel i priser, innehåll eller information på
              webbplatsen.
            </p>
            <br />
            <h2 className="text-xl font-bold font-geist leading-[32px]">
              Betalning
            </h2>
            <p className="font-semibold *:font-geist">
              Vi erbjuder flera olika betalningsalternativ i samarbete med våra
              betalningsleverantörer:
            </p>
            <ul className="list-disc pl-8 space-y-2 *:font-geist">
              <li>Direktbetalning</li>
              <li>Delbetalning</li>
              <li>Fakturabetalning</li>
              <li>Kortbetalning</li>
            </ul>
            <p className="font-geist">
              Samtliga utbildningar betalas i förskott enligt angivna
              betalningsvillkor.
            </p>
            <br />
            <h2 className="text-xl font-bold font-geist leading-[32px]">
              14 dagars ångerrätt
            </h2>

            <p className="font-geist">
              Som privatkund har du rätt att ångra ditt köp inom 14 dagar från
              köpdatumet enligt distansavtalslagen, förutsatt att utbildningen
              inte har slutförts eller påbörjats i större omfattning.
            </p>
            <p className="font-geist">
              Vid avbokning senare än 14 dagar innan utbildningsstart debiteras
              full kursavgift. Detta gäller även vid utebliven närvaro eller
              avbruten utbildning.
            </p>
            <p className="font-geist">
              Avbokning eller ändring ska meddelas skriftligen via e-post.
            </p>
            <br />
            <h2 className="text-xl font-bold font-geist leading-[32px]">
              Genomförande
            </h2>
            <p className="font-semibold">
              Undervisningen bedrivs digitalt via vår lärplattform där du får
              tillgång till:
            </p>
            <ul className="list-disc pl-8 space-y-2 *:font-geist">
              <li>Kursmaterial</li>
              <li>Läroplan</li>
              <li>Uppgifter och övningar</li>
              <li>Utbildningens samtliga moment</li>
            </ul>
            <p className="font-geist">
              Utbildningarna genomförs på distans och kräver eget ansvar och
              engagemang från deltagaren. Du studerar i flexibel takt utifrån
              utbildningens upplägg.
            </p>
            <p className="font-geist">
              Diplom eller certifikat utfärdas efter genomförd och godkänd
              utbildning där detta ingår.
            </p>
            <br />
            <h2 className="text-xl font-bold font-geist leading-[32px]">
              Utvärdering & Feedback
            </h2>
            <p className="font-geist">
              Vi erbjuder alla deltagare möjligheten att lämna feedback kring
              utbildningen och studieupplevelsen. Dina synpunkter hjälper oss
              att kontinuerligt utveckla och förbättra våra utbildningar och
              tjänster.
            </p>
            <p className="font-semibold *:font-geist">Vi välkomnar:</p>
            <ul className="list-disc pl-8 space-y-2 *:font-geist">
              <li>Synpunkter</li>
              <li>Kritik</li>
              <li>Förbättringsförslag</li>
              <li>Klagomål</li>
            </ul>
            <p className="font-geist">
              Vår kundtjänst arbetar löpande med att hantera inkomna ärenden och
              återkopplar normalt inom 48 timmar på vardagar.
            </p>
            <br />
            <h2 className="text-xl font-bold leading-[32px]">
              Kvalitetspolicy
            </h2>
            <p className="font-geist">
              Vår vision är att ge människor möjlighet att utveckla sina
              färdigheter, stärka sin kompetens och skapa nya möjligheter på
              arbetsmarknaden.
            </p>
            <p className="font-semibold *:font-geist">
              Vi arbetar kontinuerligt med:
            </p>
            <ul className="list-disc pl-8 space-y-2 *:font-geist">
              <li>Rekrytering av ämnesexperter</li>
              <li>Uppdatering av utbildningsinnehåll</li>
              <li>Analys av arbetsmarknadens behov</li>
              <li>Flexibla och moderna utbildningslösningar</li>
              <li>Teknisk utveckling av lärplattformen</li>
              <li>Kvalitetssäkring och förbättringsarbete</li>
            </ul>
            <p className="font-geist">
              Vår målsättning är att erbjuda utbildningar med hög kvalitet,
              relevant innehåll och tydliga utbildningsmål.
            </p>
            <br />
            <h2 className="text-xl font-bold leading-[32px]">
              Integritetspolicy
            </h2>
            <p className="font-geist">
              Vi värnar om din personliga integritet och behandlar
              personuppgifter enligt Dataskyddsförordningen (GDPR).
            </p>
            <p className="font-geist">
              När du använder våra tjänster eller fyller i formulär på
              webbplatsen kan vi samla in följande uppgifter:
            </p>
            <ul className="list-disc pl-8 space-y-2 *:font-geist">
              <li>Namn</li>
              <li>Telefonnummer</li>
              <li>E-postadress</li>
              <li>Adress och faktureringsuppgifter</li>
              <li>Företagsinformation</li>
              <li>Teknisk information om enhet och användning</li>
            </ul>
            <p className="font-semibold *:font-geist">
              Personuppgifterna används för att:
            </p>
            <ul className="list-disc pl-8 space-y-2 *:font-geist">
              <li>Administrera köp och utbildningar</li>
              <li>Kommunicera med dig</li>
              <li>Ge support och kundservice</li>
              <li>Skicka relevant information och erbjudanden</li>
              <li>Förbättra våra tjänster och användarupplevelsen</li>
            </ul>
            <br />
            <h3 className="text-lg font-bold leading-[28px] font-geist">
              Delning av personuppgifter
            </h3>
            <p className="font-geist">
              Vi delar endast personuppgifter när det är nödvändigt för att
              kunna tillhandahålla våra tjänster.
            </p>
            <p className="font-geist">Uppgifter kan delas med:</p>
            <ul className="list-disc pl-8 space-y-2 *:font-geist">
              <li>Betalningsleverantörer</li>
              <li>Tekniska systemleverantörer</li>
              <li>Utbildare och samarbetspartner</li>
              <li>Myndigheter när lag kräver detta</li>
            </ul>
            <p className="font-geist">
              Vi säljer aldrig personuppgifter till tredje part.
            </p>
            <br />
            <h3 className="text-lg font-bold leading-[28px] font-geist">
              Lagring av personuppgifter
            </h3>
            <p className="font-geist">
              Personuppgifter lagras endast så länge det krävs för att:
            </p>
            <ul className="list-disc pl-8 space-y-2 *:font-geist">
              <li>Fullfölja våra åtaganden</li>
              <li>Uppfylla lagkrav</li>
              <li>Hantera kundrelationer och support</li>
            </ul>
            <p className="font-geist">
              Därefter raderas eller anonymiseras uppgifterna.
            </p>
            <br />
            <h3 className="text-lg font-bold leading-[28px] font-geist">
              Dina rättigheter
            </h3>
            <p className="font-semibold font-geist">Du har rätt att:</p>
            <ul className="list-disc pl-8 space-y-2 *:font-geist">
              <li>Begära registerutdrag</li>
              <li>Rätta felaktiga uppgifter</li>
              <li>Begära radering av uppgifter</li>
              <li>Invända mot behandling</li>
              <li>Begära dataportabilitet</li>
              <li>Återkalla samtycke till marknadsföring</li>
            </ul>
            <p className="font-geist">
              För frågor kring personuppgifter eller GDPR är du välkommen att
              kontakta oss.
            </p>
            <br />
            <h2 className="text-xl font-bold leading-[32px] font-geist">
              Kontakt
            </h2>
            <p className="font-geist">Framgångsinstitutet</p>
            <p className="font-geist">
              <strong className="font-bold">E-post:</strong>{" "}
              info@framgangsinstitutet.se
            </p>
            <p className="font-geist">
              <strong className="font-bold">Adress:</strong> Ringvägen 131, 116
              61 Stockholm, Sverige
            </p>
          </div>
          {/* // )} */}
        </div>
      </section>
    </Layout>
  )
}

export async function getServerSideProps() {
  let entryFields = null

  try {
    const entry = await getContentfulEntryById("2Ooxn7QV3g9io2Btjf2Knk")
    console.log("Fetched Contentful terms entry:", entry) // Debugging log
    if (entry?.fields) {
      entryFields = entry.fields
    }
  } catch (error) {
    console.error("Error loading Contentful terms entry:", error)
  }

  return {
    props: {
      entryFields,
    },
  }
}
