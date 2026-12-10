import { Text, View } from '@react-pdf/renderer';
import { Bullet, CvDocument, CvLink, Experience, Paragraph, Section } from './pdf/layout.js';
import { styles } from './pdf/styles.js';

export function Cv() {
  const location = 'London, United Kingdom';

  return (
    <CvDocument
      name="Mitja Kramberger"
      role="Engineering Leader"
      contact={
        <>
          mitja.kramberger@gmail.com
          <Text style={styles.contactSeparator}>{'\u2004\u2004·\u2004\u2004'}</Text>
          <CvLink href="http://github.com/mkramb">github.com/mkramb</CvLink>
          <Text style={styles.contactSeparator}>{'\u2004\u2004·\u2004\u2004'}</Text>
          <CvLink href="http://linkedin.com/in/mkramb">linkedin.com/in/mkramb</CvLink>
        </>
      }
    >
      <Section title="Highlights" variant="first">
        <View style={styles.sectionList}>
          <Bullet label="SRE Culture">
            Cut workflow runtimes from hours to under a minute by using cloud services and
            optimizing build tools across the organization. I brought the same focus on efficiency
            to industry leaders Atlassian and CloudBees, where I helped improve engineering
            workflows at scale.
          </Bullet>
          <Bullet label="Service Orchestration">
            Led telemetry adoption across the technology stack, drawing on deep experience with AWS
            and Kubernetes. By integrating monitoring tools and practices into engineering
            workflows, I helped teams understand how their services were performing and make
            better-informed decisions about reliability.
          </Bullet>
          <Bullet label="Courage to spark change">
            Continuous improvement is a team effort, and it often starts with someone willing to try
            a new idea. After winning{' '}
            <CvLink href="https://youtu.be/gdmrfGAZB0g?t=415">a hackathon at Atlassian</CvLink>, I
            worked with teammates to turn the idea into a product, taking it from prototype to
            release.
          </Bullet>
        </View>
      </Section>

      <Section title="Technical Proficiencies">
        <View style={styles.sectionList}>
          <Bullet label="Applied AI">
            Agent harnesses and AI workflows for document processing and commerce.
          </Bullet>
          <Bullet label="Cloud & Observability">
            AWS, Kubernetes, serverless architecture, and OpenTelemetry.
          </Bullet>
          <Bullet label="Event-Driven Architecture">NATS, Kafka, and Redis.</Bullet>
        </View>
      </Section>

      <Section title="Experience" variant="experience">
        <View style={styles.experience}>
          <Experience
            company="Risk Ledger"
            href="https://riskledger.com/"
            location={location}
            role="Principal Engineer"
            dates="Mar ’26 – Present"
          >
            <Paragraph>
              Own the delivery of AI features that help customers assess and manage supplier risk.
              Develop the agent harness that brings those capabilities into the product and supports
              new customer-facing workflows. Lead AI adoption across engineering, helping teams
              identify where AI can improve their day-to-day work.
            </Paragraph>
          </Experience>

          <Experience
            company="Forter"
            href="https://www.forter.com/"
            location={location}
            role="Staff Engineer"
            dates="May ’25 – Mar ’26"
            achievements={[
              'Introduced a payment orchestrator to unify integrations and streamline merchant onboarding.',
              'Partnered with Product to align fraud prevention with payment goals.',
            ]}
          >
            <Paragraph>
              Worked on payment solutions to drive secure and frictionless commerce.
            </Paragraph>
          </Experience>

          <Experience
            company="PrimaryBid"
            href="https://primarybid.com/"
            location={location}
            role="Senior Principal Engineer"
            dates="Oct ’21 – Apr ’25"
            achievements={[
              'Scaled allocation to 100,000+ events per second, increasing deal participation by more than 10%.',
              'Cut failed allocations by 95% through horizontal scaling and automated retries.',
            ]}
          >
            <Paragraph>
              Led the rebuild of accounting and allocation platforms for retail IPO participation.
              Worked with Data and Strategy to support 10× the transaction volume and advised the
              CTO on new product opportunities.
            </Paragraph>
          </Experience>

          <Experience
            company="Checkout.com"
            href="https://www.checkout.com"
            location={location}
            role="Senior Engineering Manager"
            dates="May ’20 – Oct ’21"
            achievements={[
              'Scaled Payment Links to tens of millions of annual transactions at 99.999% availability.',
              'Cut merchant go-live time for new payment methods from days to minutes.',
            ]}
          >
            <Paragraph>
              Led Alternative Payments orchestration and Payment Links. Worked with the CTO and
              commercial and product leaders to expand payment coverage and adoption. Promoted
              serverless-first engineering standards across teams.
            </Paragraph>
          </Experience>

          <Experience
            company="Photobox"
            href="http://www.photobox.com"
            location={location}
            role="Principal Engineer"
            dates="Apr ’19 – Apr ’20"
            achievements={[
              'Cut infrastructure costs by 30% with on-demand scaling and pay-per-use rendering.',
              'Reduced rendering-related support tickets by 40% with automated playbooks.',
            ]}
          >
            <Paragraph>
              Built a photobook rendering service with automated retries and monitoring, speeding up
              rendering by 100× and cutting average processing time from hours to minutes.
            </Paragraph>
          </Experience>

          <Text style={styles.previousExperience}>
            <Text style={styles.bold}>Earlier experience:</Text>{' '}
            <CvLink href="https://www.jpmorganchase.com/">JPMorgan Chase & Co.</CvLink>,{' '}
            <CvLink href="https://www.cloudbees.com/">CloudBees</CvLink>,{' '}
            <CvLink href="https://www.atlassian.com/">Atlassian</CvLink>,{' '}
            <CvLink href="https://www.sky.com/">Sky TV</CvLink>,{' '}
            <CvLink href="https://www.lloydsbankinggroup.com/">Lloyds Banking Group</CvLink>.
          </Text>
        </View>

        <Text style={styles.footer}>
          See <CvLink href="http://www.linkedin.com/in/mkramb">LinkedIn</CvLink> for my full work
          history.
        </Text>
      </Section>
    </CvDocument>
  );
}
