'use client'

import { createElement, memo, type ReactNode } from 'react'
import { cx } from '../../utils/cx.js'
import s from './liquidNavListPanel.module.css'

export interface I_liquidNavListPanelItem {
	value: string
	label: string
	icon: () => JSX.Element
	href?: string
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
		<div role='listbox' aria-label={ariaLabel} className={cx(s.shell, className)}>
			{items.map((item) => {
				const isSelected = item.value === selectedKey
				const Icon = item.icon

				const sharedProps = {
					key: item.value,
					role: 'option',
					'aria-selected': isSelected,
					className: cx(s.row, isSelected && s.rowSelected),
					onClick: () => onSelect(item.value)
				}

				const content = (
					<>
						<span className={s.icon}>
							<Icon />
						</span>
						<p className={s.label}>{item.label}</p>
						{item.trailing ? <span className={s.trailing}>{item.trailing}</span> : null}
					</>
				)

				return item.href
					? createElement('a', { ...sharedProps, href: item.href }, content)
					: createElement('button', { ...sharedProps, type: 'button' }, content)
			})}
		</div>
	)
) as (props: I_liquidNavListPanelProps) => ReactNode
