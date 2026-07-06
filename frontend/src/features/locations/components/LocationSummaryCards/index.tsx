import { Description, Grid, Label, SummaryCard, Value } from './styles'

// Tipo local do card de resumo (equivalente ao EquipmentDetailSummary, mas para Localizações).
export interface LocationDetailSummary {
  id: string
  title: string
  value: string | number
  description: string
}

interface LocationSummaryCardsProps {
  summaries: LocationDetailSummary[]
}

export function LocationSummaryCards({ summaries }: LocationSummaryCardsProps) {
  return (
    <Grid aria-label="Resumo do local">
      {summaries.map((summary) => (
        <SummaryCard key={summary.id} styles={{ body: { padding: 16 } }}>
          <Label>{summary.title}</Label>
          <Value>{summary.value}</Value>
          <Description>{summary.description}</Description>
        </SummaryCard>
      ))}
    </Grid>
  )
}