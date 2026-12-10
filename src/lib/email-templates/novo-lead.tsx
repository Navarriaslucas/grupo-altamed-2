import React from 'react'
import { Body, Container, Head, Heading, Html, Preview, Section, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'
import { EMAIL_DESTINO_LEADS } from '../email-comercial'

interface Props {
  name?: string
  company?: string
  employees?: string
  phone?: string
  message?: string
}

const Row = ({ label, value }: { label: string; value?: string | undefined }) => (
  <Text style={row}>
    <strong>{label}:</strong> {value || '—'}
  </Text>
)

const Email = ({ name, company, employees, phone, message }: Props) => (
  <Html lang="pt-BR" dir="ltr">
    <Head />
    <Preview>Novo contato pelo site: {company || name || 'nova mensagem'}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>Novo lead pelo site</Heading>
        <Text style={intro}>Uma pessoa preencheu o formulário de contato do site do Grupo Altamed.</Text>
        <Section style={box}>
          <Row label="Nome" value={name} />
          <Row label="Empresa" value={company} />
          <Row label="Porte da equipe" value={employees} />
          <Row label="Telefone" value={phone} />
          <Row label="Mensagem" value={message} />
        </Section>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: (d: Record<string, any>) => `Novo lead pelo site — ${d['company'] || d['name'] || 'Contato'}`,
  displayName: 'Novo lead (comercial)',
  to: EMAIL_DESTINO_LEADS,
  previewData: { name: 'Maria Silva', company: 'Empresa Exemplo', employees: '21 a 50', phone: '(19) 99999-0000', message: 'Gostaria de um orçamento de PCMSO.' },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif' }
const container = { padding: '24px 28px', maxWidth: '560px' }
const h1 = { color: '#0f6b6b', fontSize: '22px', margin: '0 0 12px' }
const intro = { color: '#333', fontSize: '14px' }
const box = { border: '1px solid #d6e6e6', borderRadius: '10px', padding: '12px 18px' }
const row = { color: '#222', fontSize: '14px', margin: '6px 0' }
