import { Alert, App as AntDesignApp, Spin } from 'antd'
import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppLayout } from '../../../../app/layout/AppLayout'
import { getRequestErrorMessage } from '../../../../shared/http/getRequestErrorMessage'
import { LocationDetailsHeader } from '../../components/LocationDetailsHeader'
import { LocationEquipmentCard } from '../../components/LocationEquipmentCard'
import {
  LocationFormModal,
  type LocationFormValues,
} from '../../components/LocationFormModal'
import { LocationHistoryCard } from '../../components/LocationHistoryCard'
import { LocationInfoCard } from '../../components/LocationInfoCard'
import { LocationRemoveModal } from '../../components/LocationRemoveModal'
import {
  LocationSummaryCards,
  type LocationDetailSummary,
} from '../../components/LocationSummaryCards'
import {
  LocationStatusModal,
  type LocationStatusFormValues,
} from '../../components/LocationStatusModal'
import { useDeleteLocation } from '../../hooks/useDeleteLocation'
import { useLocationDetails } from '../../hooks/useLocationDetails'
import { useLocationEquipment } from '../../hooks/useLocationEquipment'
import { useLocationHistory } from '../../hooks/useLocationHistory'
import { useUpdateLocation } from '../../hooks/useUpdateLocation'
import { useUpdateLocationStatus } from '../../hooks/useUpdateLocationStatus'
import {
  formatLocationDate,
  getLocationStatusLabel,
  locationStatusOptions,
  locationTypeOptions,
  type LocationDetails,
  type LocationType,
} from '../../types/location'
import { Container, ContentGrid, MainColumn, SideColumn, StarterBox } from './styles'

// Mesmo padrão do buildLocationPayload usado na LocationsPage.
function buildLocationPayload(values: LocationFormValues) {
  return {
    code: values.code.trim(),
    name: values.name.trim(),
    type: values.type as LocationType,
    building: values.building?.trim() || undefined,
    floor: values.floor?.trim() || undefined,
    room: values.room?.trim() || undefined,
    description: values.description?.trim() || null,
    status: values.status,
  }
}

function buildLocationSummary(location: LocationDetails): LocationDetailSummary[] {
  return [
    {
      id: 'status',
      title: 'Situação',
      value: getLocationStatusLabel(location.status),
      description: location.status === 'ACTIVE' ? 'Disponível para uso' : 'Local inativo',
    },
    {
      id: 'equipmentCount',
      title: 'Equipamentos',
      value: location.equipmentCount,
      description: 'Total vinculado a este local',
    },
    {
      id: 'available',
      title: 'Disponíveis',
      value: location.equipmentSummary?.available ?? 0,
      description: 'Equipamentos prontos para uso',
    },
    {
      id: 'updatedAt',
      title: 'Atualizado',
      value: formatLocationDate(location.updatedAt),
      description: 'Última alteração',
    },
  ]
}

export function LocationDetailsPage() {
  const { message: messageApi } = AntDesignApp.useApp()
  const navigate = useNavigate()

  // O ID vem da URL /locations/:locationId
  const { locationId } = useParams()

  const [isFormModalOpen, setIsFormModalOpen] = useState(false)
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false)
  const [isRemoveModalOpen, setIsRemoveModalOpen] = useState(false)

  const locationQuery = useLocationDetails(locationId)
  const equipmentQuery = useLocationEquipment(locationId)
  const historyQuery = useLocationHistory(locationId)

  const updateLocation = useUpdateLocation()
  const updateLocationStatus = useUpdateLocationStatus()
  const deleteLocation = useDeleteLocation()

  const location = locationQuery.data
  const equipmentList = equipmentQuery.data?.data ?? []
  const historyList = historyQuery.data?.data ?? []

  const isLoading = locationQuery.isLoading
  const loadError =
    (!locationId ? 'ID do local não encontrado na rota.' : '') || locationQuery.errorMessage

  const isSavingForm = updateLocation.isLoading
  const isSavingStatus = updateLocationStatus.isLoading
  const isRemovingLocation = deleteLocation.isLoading

  const summaries = useMemo(
    () => (location ? buildLocationSummary(location) : []),
    [location],
  )

  async function handleSubmitFormModal(values: LocationFormValues) {
    if (!location) {
      return
    }

    try {
      await updateLocation.update({
        locationId: location.id,
        payload: buildLocationPayload(values),
      })
      await locationQuery.reload()
      messageApi.success('Local atualizado com sucesso.')
      setIsFormModalOpen(false)
    } catch (error) {
      messageApi.error(getRequestErrorMessage(error))
    }
  }

  async function handleSubmitStatusModal(values: LocationStatusFormValues) {
    if (!location) {
      return
    }

    try {
      await updateLocationStatus.updateStatus({
        locationId: location.id,
        payload: {
          status: values.status,
          note: values.note?.trim() || null,
        },
      })
      await locationQuery.reload()
      messageApi.success('Situação atualizada com sucesso.')
      setIsStatusModalOpen(false)
    } catch (error) {
      messageApi.error(getRequestErrorMessage(error))
    }
  }

  async function handleConfirmRemoveLocation() {
    if (!location) {
      return
    }

    try {
      await deleteLocation.remove(location.id)
      messageApi.success('Local excluído com sucesso.')
      setIsRemoveModalOpen(false)
      navigate('/locations')
    } catch (error) {
      // Se a API bloquear (equipamento vinculado), mostramos o erro e mantemos o modal aberto.
      messageApi.error(getRequestErrorMessage(error))
    }
  }

  if (isLoading) {
    return (
      <AppLayout currentPage="Detalhes">
        <Container>
          <StarterBox>
            <Spin /> Carregando local...
          </StarterBox>
        </Container>
      </AppLayout>
    )
  }

  if (loadError || !location) {
    return (
      <AppLayout currentPage="Detalhes">
        <Container>
          <Alert
            showIcon
            message="Local não encontrado"
            description={loadError || 'Não foi possível exibir este local.'}
            type="error"
          />
        </Container>
      </AppLayout>
    )
  }

  return (
    <AppLayout currentPage="Detalhes">
      <Container>
        <LocationDetailsHeader
          location={location}
          onBack={() => navigate('/locations')}
          onChangeStatus={() => setIsStatusModalOpen(true)}
          onEdit={() => setIsFormModalOpen(true)}
          onRemove={() => setIsRemoveModalOpen(true)}
        />

        <LocationSummaryCards summaries={summaries} />

        <ContentGrid>
          <MainColumn>
            <LocationInfoCard location={location} />
            <LocationEquipmentCard equipment={equipmentList} />
          </MainColumn>

          <SideColumn>
            <LocationHistoryCard history={historyList} />
          </SideColumn>
        </ContentGrid>

        <LocationFormModal
          location={location}
          mode="edit"
          open={isFormModalOpen}
          confirmLoading={isSavingForm}
          statusOptions={locationStatusOptions}
          typeOptions={locationTypeOptions}
          onCancel={() => setIsFormModalOpen(false)}
          onSubmit={handleSubmitFormModal}
        />

        <LocationStatusModal
          location={location}
          open={isStatusModalOpen}
          confirmLoading={isSavingStatus}
          statusOptions={locationStatusOptions}
          onCancel={() => setIsStatusModalOpen(false)}
          onSubmit={handleSubmitStatusModal}
        />

        <LocationRemoveModal
          location={location}
          open={isRemoveModalOpen}
          confirmLoading={isRemovingLocation}
          onCancel={() => setIsRemoveModalOpen(false)}
          onConfirm={handleConfirmRemoveLocation}
        />
      </Container>
    </AppLayout>
  )
}