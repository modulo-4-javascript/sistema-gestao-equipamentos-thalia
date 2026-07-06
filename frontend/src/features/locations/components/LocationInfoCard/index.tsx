import {
  formatLocationDate,
  getLocationTypeLabel,
  type LocationDetails,
} from '../../types/location'
import { DescriptionList, Detail, InfoCard, Term, Title, Value } from './styles'

interface LocationInfoCardProps {
  location: LocationDetails
}

function formatRoomLabel(room?: string) {
  if (!room) {
    return undefined
  }
  return room.toLowerCase().startsWith('sala') ? room : `Sala ${room}`
}

export function LocationInfoCard({ location }: LocationInfoCardProps) {
  return (
    <InfoCard styles={{ body: { padding: 24 } }}>
      <Title>Informações gerais</Title>

      <DescriptionList>
        <Detail>
          <Term>Tipo</Term>
          <Value>{getLocationTypeLabel(location.type)}</Value>
        </Detail>

        <Detail>
          <Term>Prédio</Term>
          <Value>{location.building ?? 'Não informado'}</Value>
        </Detail>

        <Detail>
          <Term>Sala / Andar</Term>
          <Value>{formatRoomLabel(location.room) ?? location.floor ?? 'Não informado'}</Value>
        </Detail>

        <Detail>
          <Term>Descrição</Term>
          <Value>{location.description ?? 'Não informado'}</Value>
        </Detail>

        <Detail>
          <Term>Data de cadastro</Term>
          <Value>{formatLocationDate(location.createdAt)}</Value>
        </Detail>

        <Detail>
          <Term>Última atualização</Term>
          <Value>{formatLocationDate(location.updatedAt)}</Value>
        </Detail>
      </DescriptionList>
    </InfoCard>
  )
}