'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/config/supabase-client'
import { valRange } from '@/utils/validate'
import { WaitingListFormType } from '@/types'

export function useWaitingList() {
  const [email, setEmail] = useState<string>('')
  const [buyAmount, setBuyAmount] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)
  const [createStatus, setCreateStatus] = useState<'success' | 'error' | 'duplicate' | 'limit' | null>(null)
  const [updateStatus, setUpdateStatus] = useState<'success' | 'error' | 'limit' | null>(null)
  const [isRegistered, setIsRegistered] = useState<boolean>(false)
  const [registeredEmail, setRegisteredEmail] = useState<string>('')
  const [currentAmount, setCurrentAmount] = useState<string>('')

  const ACT_PRICE = 0.02
  const MAX_INVESTMENT = 10000
  const MIN_INVESTMENT = 10

  useEffect(() => {
    const savedEmail = localStorage.getItem('waitlist_email')
    const savedAmount = localStorage.getItem('waitlist_amount')
    
    if (savedEmail && savedAmount) {
      setIsRegistered(true)
      setRegisteredEmail(savedEmail)
      setCurrentAmount(savedAmount)
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const amount = parseFloat(buyAmount)
    
    if (!email || !buyAmount || amount <= 0) return
    
    if (valRange(amount, MIN_INVESTMENT, MAX_INVESTMENT)) {
      setCreateStatus('limit')
      return
    }

    setLoading(true)
    setCreateStatus(null)

    try {
      const formData: WaitingListFormType = {
        email: email.toLowerCase().trim(),
        buy_amount: amount
      }

      const { error } = await supabase
        .from('waiting_list')
        .insert(formData)

      if (error) {
        if (error.code === '23505') throw new Error('duplicate')
        throw error
      }

      localStorage.setItem('waitlist_email', email)
      localStorage.setItem('waitlist_amount', buyAmount)

      setCreateStatus('success')
      setRegisteredEmail(email)
      setCurrentAmount(buyAmount)
      setIsRegistered(true)
      setEmail('')
      setBuyAmount('')
    } catch (error: any) {
      if (error.message === 'duplicate') setCreateStatus('duplicate')
      else setCreateStatus('error')
    } finally {
      setLoading(false)
    }
  }

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    const amount = parseFloat(buyAmount)
    
    if (!buyAmount || amount <= 0) return
    
    if (valRange(amount, MIN_INVESTMENT, MAX_INVESTMENT)) {
      setUpdateStatus('limit')
      return
    }

    if (amount === parseFloat(currentAmount)) return

    setLoading(true)
    setUpdateStatus(null)

    try {
      const updateData: Pick<WaitingListFormType, 'buy_amount'> = {
        buy_amount: amount
      }

      const { data, error } = await supabase
        .from('waiting_list')
        .update(updateData)
        .eq('email', registeredEmail.toLowerCase().trim())
        .select()

      if (error) throw error

      if (data && data.length > 0) {
        const updatedAmount = data[0].buy_amount
        localStorage.setItem('waitlist_amount', updatedAmount.toString())
        setCurrentAmount(updatedAmount.toString())
        setUpdateStatus('success')
        setBuyAmount('')
      } else {
        throw new Error('No se encontró el registro para actualizar')
      }
    } catch (error: any) {
      setUpdateStatus('error')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    localStorage.removeItem('waitlist_email')
    localStorage.removeItem('waitlist_amount')
    setIsRegistered(false)
    setRegisteredEmail('')
    setCurrentAmount('')
    setCreateStatus(null)
    setUpdateStatus(null)
  }

  return {
    email, setEmail,
    buyAmount, setBuyAmount,
    loading,
    createStatus, setCreateStatus,
    updateStatus, setUpdateStatus,
    isRegistered, setIsRegistered,
    registeredEmail, setRegisteredEmail,
    currentAmount, setCurrentAmount,
    handleSubmit,
    handleUpdate,
    handleReset,
    ACT_PRICE,
    MAX_INVESTMENT,
    MIN_INVESTMENT
  }
}