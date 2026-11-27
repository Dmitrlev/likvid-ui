'use client'

import { memo, type ReactNode } from 'react'
import { cx } from '../../utils/cx.js'
import { LiquidContainer } from '../LiquidContainer/index.js'
import s from './liquidNavListPanel.module.css'

export interface I_liquidNavListPanelItem {
	value: string
	label: string
	icon: () => JSX.Element
	href: string
	trailing?: string
}

interface I_liquidNavListPanelProps {
	items: readonly I_liquidNavListPanelItem[]
	selectedKey: string
	onSelect: (value: string) => void
	className?: string
	ariaLabel?: string
}

export const LiquidNavListPanel = memo(
	({ items, selectedKey, onSelect, className, ariaLabel }: I_liquidNavListPanelProps) => (
		<LiquidContainer.section role='listbox' aria-label={ariaLabel} className={cx(s.shell, className)}>
			{items.map((item) => {
				const isSelected = item.value === selectedKey
				const Icon = item.icon

				return (
					<a
						key={item.value}
						href={item.href}
						role='option'
						aria-selected={isSelected}
						className={cx(s.row, isSelected && s.rowSelected)}
						onClick={() => onSelect(item.value)}
					>
						<span className={s.icon}>
							<Icon />
						</span>
						<p className={s.label}>{item.label}</p>
						{item.trailing ? <span className={s.trailing}>{item.trailing}</span> : null}
					</a>
				)
			})}
		</LiquidContainer.section>
	)
) as (props: I_liquidNavListPanelProps) => ReactNode
