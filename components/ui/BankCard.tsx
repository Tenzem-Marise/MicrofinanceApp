import { formatAmount } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

interface CreditCardProps {
    account: any
    userName?: string
    showBalance?: boolean
    showIcons?: boolean
}

const BankCard = ({ account, userName, showBalance = true,
    showIcons = false }:
    CreditCardProps) => {
    return (
        <div className='flex flex-col'>
            <Link href='/' className='bank-card'>
                <div className='bank-card_content'>
                    {/* Paypass icon at TOP */}
                    {showIcons && (
                        <Image
                            src='/icons/lines.svg'
                            width={316}
                            height={190}
                            alt='lines'
                            className='absolute top-0 left-0 w-full h-full object-cover rounded-[20px]'
                        />
                    )}
                    {showIcons && (
                        <div className='flex justify-end '>
                            <Image
                                src='/icons/Paypass.svg'
                                width={20}
                                height={20}
                                alt='pay'
                            />
                        </div>
                    )}

                    <div>
                        <h1 className='text-16 font-semibold text-white'>
                            {account.name || userName}
                        </h1>
                        <p className='font-ibm-plex-serif font-black text-white'>
                            {formatAmount(account.currentBalance)}
                        </p>
                    </div>

                    <article className='flex flex-col gap-2'>
                        <div className='flex justify-between'>
                            <h1 className='text-12 font-semibold text-white'>
                                {userName}
                            </h1>
                            <h2 className='text-12 font-semibold text-white'>
                                ●●/●●
                            </h2>
                        </div>
                        <p className='text-14 font-semibold tracking-[1.1px] text-white'>
                            ●●●● ●●●● ●●●● <span className='text-16'>1234</span>
                        </p>
                    </article>

                    {/* Mastercard icon at BOTTOM */}
                    {showIcons && (
                        <div className='flex justify-end mt-2'>
                            <Image
                                src='/icons/mastercard.svg'
                                width={45}
                                height={32}
                                alt='mastercard'
                                className='ml-5'
                            />
                        </div>
                    )}
                </div>
                
            </Link>
        </div>
    )
}

export default BankCard