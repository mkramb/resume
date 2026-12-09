/*
 * Layout adapted from the resume template by Cies Breijs.
 *
 * Copyright (c) 2012 Cies Breijs
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
import { Document, Link, Page, Text, View } from '@react-pdf/renderer';
import type { ReactNode } from 'react';
import { pageSize, styles } from './styles.js';

export function CvDocument({
  name,
  role,
  contact,
  children,
}: {
  name: string;
  role: string;
  contact: ReactNode;
  children: ReactNode;
}) {
  return (
    <Document title={`${name} — Resume`} author={name} subject={role} language="en-GB">
      <Page size={pageSize} style={styles.page}>
        <View wrap={false}>
          <Text style={styles.title}>
            {name}
            <Text style={styles.role}>{'\u2002\u2009\u200a' + role}</Text>
          </Text>
          <Text style={styles.contact}>{contact}</Text>
        </View>
        {children}
      </Page>
    </Document>
  );
}

export function CvLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link src={href} style={styles.link}>
      {children}
    </Link>
  );
}

export function Section({
  title,
  children,
  variant,
}: {
  title: string;
  children: ReactNode;
  variant?: 'first' | 'experience';
}) {
  const ruleStyle =
    variant === 'first' ? styles.firstRule : variant === 'experience' ? styles.experienceRule : {};
  return (
    <View>
      <View style={[styles.rule, ruleStyle]} />
      <Text style={styles.sectionHeading} minPresenceAhead={24}>
        {title}
      </Text>
      {children}
    </View>
  );
}

export function Bullet({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <View style={styles.bulletRow} wrap={false}>
      <Text style={styles.bulletMarker}>•</Text>
      <Text style={styles.bulletText}>
        {label && <Text style={styles.bold}>{label + ' '}</Text>}
        {children}
      </Text>
    </View>
  );
}

export function Paragraph({
  children,
  spacing,
}: {
  children: ReactNode;
  spacing?: 'dense' | 'narrow';
}) {
  const spacingStyle =
    spacing === 'dense' ? styles.denseLine : spacing === 'narrow' ? styles.narrowLine : {};
  return <Text style={[styles.paragraph, spacingStyle]}>{children}</Text>;
}

interface CompanyProps {
  company: string;
  href: string;
}

function DateRange({ dates }: { dates: string }) {
  // Match the tighter spacing between the apostrophe and the year in the original PDF.
  const [start, ...rest] = dates.split('’');
  return (
    <>
      {start}
      {rest.map((part, index) => (
        <Text key={index}>
          <Text style={styles.dateApostrophe}>’</Text>
          {part}
        </Text>
      ))}
    </>
  );
}

function CompanyRow({ company, href, detail }: CompanyProps & { detail: ReactNode }) {
  return (
    <View style={styles.headingRow}>
      <Text style={styles.company}>
        <CvLink href={href}>{company}</CvLink>
      </Text>
      <Text style={styles.smallCaps}>{detail}</Text>
    </View>
  );
}

interface ExperienceProps extends CompanyProps {
  location: string;
  role: string;
  dates: string;
  children: ReactNode;
  achievements?: ReactNode[];
}

export function Experience({
  company,
  href,
  location,
  role,
  dates,
  children,
  achievements,
}: ExperienceProps) {
  return (
    <View style={styles.entry} wrap={false}>
      <CompanyRow company={company} href={href} detail={location} />
      <View style={[styles.headingRow, styles.position]}>
        <Text style={styles.positionTitle}>{role}</Text>
        <Text style={styles.italic}>
          <DateRange dates={dates} />
        </Text>
      </View>
      <View style={styles.description}>
        {children}
        {achievements && (
          <View style={styles.achievements}>
            {achievements.map((achievement, index) => (
              <Bullet key={index}>{achievement}</Bullet>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}

export function PreviousExperience({ company, href, dates }: CompanyProps & { dates: string }) {
  return (
    <View style={styles.previousEntry} wrap={false}>
      <CompanyRow company={company} href={href} detail={<DateRange dates={dates} />} />
    </View>
  );
}
