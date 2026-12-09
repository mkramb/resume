import { Text, View } from '@react-pdf/renderer';
import {
  Bullet,
  CvDocument,
  CvLink,
  Experience,
  Paragraph,
  PreviousExperience,
  Section,
} from './pdf/layout.js';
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
            Enabled workflows that previously required hours to complete to run in under a minute by
            leveraging cloud services and optimizing build tools across the organization.
            Additionally, I bring valuable experience from{' '}
            <Text style={styles.tightHighlightLine}>
              industry-leading companies such as Atlassian and CloudBees, where I contributed to
              driving efficiency and innovation at
            </Text>{' '}
            scale.
          </Bullet>
          <Bullet label="Service Orchestration">
            I possess in-depth expertise in AWS and Kubernetes, with a proven track record of
            championing the adoption of telemetry across the entire technology stack. By integrating
            advanced monitoring tools and practices, I have empowered teams to gain actionable
            insights into system performance and reliability.
          </Bullet>
          <Bullet label="Courage to spark change">
            Continuous improvement is a collective responsibility, but taking action is an
            individual commitment. A prime example of this is winning{' '}
            <CvLink href="https://youtu.be/gdmrfGAZB0g?t=415">a hackathon at Atlassian</CvLink>{' '}
            <Text style={styles.tightHighlightLine}>
              and successfully transforming the idea into a
            </Text>{' '}
            shipped product, demonstrating initiative, collaboration, and execution.
          </Bullet>
        </View>
      </Section>

      <Section title="Technical Proficiencies">
        <View style={styles.sectionList}>
          <Bullet label="AI Focus">
            Agentic systems for document processing, commerce workflows, and practical AI adoption.
          </Bullet>
          <Bullet label="Cloud & Observability">
            Kubernetes, serverless platforms, and OpenTelemetry.
          </Bullet>
          <Bullet label="Event-Driven Systems">NATS, Kafka, and Redis.</Bullet>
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
              Designing federated functionality that helps organizations collaborate on supplier
              risk.
            </Paragraph>
            <Paragraph>
              Driving AI adoption in product and engineering workflows to accelerate analysis,
              delivery, and operations.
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
              'Improved allocation throughput to 100,000+ events per second, directly increasing deal participation (10+%).',
              'Implemented horizontal scaling and retry strategies that reduced failed allocations by 95%.',
            ]}
          >
            <Paragraph>
              Owned the rebuild of internal accounting and allocation platforms used for retail
              investor participation in IPOs. Partnered with Data and Strategy teams to deliver
              scalable allocation models that could handle 10x higher transaction volumes. Advised
              the CTO on pitching new product opportunities and translated strategy into Product
              features.
            </Paragraph>
          </Experience>

          <Experience
            company="Checkout.com"
            href="https://www.checkout.com"
            location={location}
            role="Senior Engineering Manager"
            dates="May ’20 – Oct ’21"
            achievements={[
              'Scaled Payment Links to process tens of millions of transactions annually with 99.999% availability.',
              <Text key="integration" style={styles.tightAchievement}>
                Enabled rapid integration of new payment methods, reducing merchant go-live
                timelines from days to minutes.
              </Text>,
            ]}
          >
            <Paragraph spacing="dense">
              Led Alternative Payments orchestration and the Payment Links product, collaborating
              with commercial and product
            </Paragraph>
            <Paragraph spacing="narrow">
              leaders to expand coverage and adoption.{'\u2002 '}Championed serverless-first
              adoption and engineering standards across
            </Paragraph>
            <Paragraph spacing="narrow">
              teams.{'\u2002 '}Worked closely with the CTO to ensure alignment across departments on
              payment strategy and execution.
            </Paragraph>
          </Experience>

          <Experience
            company="Photobox"
            href="http://www.photobox.com"
            location={location}
            role="Principal Engineer"
            dates="Apr ’19 – Apr ’20"
            achievements={[
              'Reduced infrastructure costs by 30% via on-demand scaling and pay-per-use rendering.',
              'Introduced automated support playbooks that lowered ticket volume for rendering issues by 40%.',
            ]}
          >
            <Paragraph>
              Delivered a 100x improvement in photobook rendering times, cutting average processing
              from hours to minutes. Designed a cost-efficient, usage-based rendering service with
              automated retries and monitoring, closely aligned with Product goals.
            </Paragraph>
          </Experience>

          <View style={styles.previousExperience}>
            <PreviousExperience
              company="CloudBees"
              href="https://www.cloudbees.com"
              dates="Jun ’18 - Apr ’19"
            />
            <PreviousExperience
              company="JPMorgan Chase & Co."
              href="https://www.jpmorgan.com/country/uk/en/jpmorgan"
              dates="Oct ’17 – May ’18"
            />
            <PreviousExperience
              company="Lab49"
              href="https://www.lab49.com"
              dates="May ’17 – Oct ’17"
            />
            <PreviousExperience
              company="Sapient Global Markets"
              href="https://www.publicissapient.com"
              dates="Aug ’16 – May ’17"
            />
            <PreviousExperience
              company="Lloyds Banking Group"
              href="https://www.lloydsbank.com"
              dates="Apr ’16 – Aug ’16"
            />
          </View>
        </View>

        <Text style={styles.footer}>
          Please refer to{' '}
          <CvLink href="http://www.linkedin.com/in/mkramb">my Linkedin profile</CvLink> for the
          complete list of work experiences.
        </Text>
      </Section>
    </CvDocument>
  );
}
