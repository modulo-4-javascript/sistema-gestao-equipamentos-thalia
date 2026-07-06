import { getEquipmentStatusLabel } from '../../../equipment/types/equipment'
import type { LocationEquipment } from '../../types/location'
import {
  EmptyText,
  EquipmentCard,
  Item,
  ItemCode,
  ItemName,
  List,
  StatusTag,
  Title,
} from './styles'

interface LocationEquipmentCardProps {
  equipment: LocationEquipment[]
}

export function LocationEquipmentCard({ equipment }: LocationEquipmentCardProps) {
  return (
    <EquipmentCard styles={{ body: { padding: 24 } }}>
      <Title>Equipamentos vinculados</Title>

      {equipment.length === 0 ? (
        <EmptyText>Nenhum equipamento vinculado a este local.</EmptyText>
      ) : (
        <List>
          {equipment.map((item) => (
            <Item key={item.id}>
              <span>
                <ItemName>{item.name}</ItemName>
                <ItemCode>{item.code}</ItemCode>
              </span>
              <StatusTag>{getEquipmentStatusLabel(item.status)}</StatusTag>
            </Item>
          ))}
        </List>
      )}
    </EquipmentCard>
  )
}