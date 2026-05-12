'use client'
import { useWaitingList } from '@/hooks/forms/use-waiting-list'
import { SuccessView } from './success-view'
import { CreateForm } from './create-form'
import { UpdateForm } from './update-form'

export function WaitingListForm() {
  const {
    email, setEmail,
    buyAmount, setBuyAmount,
    loading,
    createStatus, setCreateStatus,
    updateStatus, setUpdateStatus,
    isRegistered,
    registeredEmail,
    currentAmount,
    handleSubmit,
    handleUpdate,
    handleReset,
    ACT_PRICE,
    MAX_INVESTMENT,
    MIN_INVESTMENT
  } = useWaitingList()

  // Vista de éxito
  if (createStatus === 'success' || updateStatus === 'success') {
    return (
      <SuccessView
        isUpdate={updateStatus === 'success'}
        isCreate={createStatus === 'success'}
        registeredEmail={registeredEmail}
        buyAmount={buyAmount}
        currentAmount={currentAmount}
        ACT_PRICE={ACT_PRICE}
        onBack={() => {
          if (updateStatus === 'success') setUpdateStatus(null)
          else setCreateStatus(null)
        }}
      />
    )
  }

  // Vista de usuario registrado
  if (isRegistered) {
    return (
      <UpdateForm
        email={registeredEmail}
        buyAmount={buyAmount}
        setBuyAmount={setBuyAmount}
        loading={loading}
        status={updateStatus}
        currentAmount={currentAmount}
        onSubmit={handleUpdate}
        onReset={handleReset}
        ACT_PRICE={ACT_PRICE}
        MAX_INVESTMENT={MAX_INVESTMENT}
        MIN_INVESTMENT={MIN_INVESTMENT}
      />
    )
  }

  // Vista inicial (creación)
  return (
    <CreateForm
      email={email}
      setEmail={setEmail}
      buyAmount={buyAmount}
      setBuyAmount={setBuyAmount}
      loading={loading}
      status={createStatus}
      onSubmit={handleSubmit}
      ACT_PRICE={ACT_PRICE}
      MAX_INVESTMENT={MAX_INVESTMENT}
      MIN_INVESTMENT={MIN_INVESTMENT}
    />
  )
}