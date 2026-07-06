import { Card, Tag } from 'antd'
import styled from 'styled-components'

export const EquipmentCard = styled(Card)`
  &.ant-card {
    border-color: #dde6ee;
    box-shadow: 0 1px 2px rgb(17 24 39 / 5%);
  }
`

export const Title = styled.h3`
  margin: 0 0 24px;
  color: #002a64;
  font-size: 20px;
  font-weight: 700;
  line-height: 28px;
`

export const List = styled.ul`
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
`

export const Item = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px;
  background: #f9fafb;
  border-radius: 6px;
`

export const ItemName = styled.strong`
  display: block;
  color: #111827;
  font-size: 14px;
  line-height: 20px;
`

export const ItemCode = styled.span`
  display: block;
  color: #6b7280;
  font-size: 12px;
  line-height: 18px;
`

export const StatusTag = styled(Tag)`
  &.ant-tag {
    margin: 0;
    border-radius: 999px;
  }
`

export const EmptyText = styled.p`
  margin: 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
`