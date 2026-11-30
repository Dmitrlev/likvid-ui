'use client'

import { memo, type ElementType, type ReactNode } from 'react'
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

/* contract for a custom link renderer (react-router NavLink, next Link, etc.);
   pass a component that forwards href/className/children and the option semantics */
export interface I_liquidNavListLinkProps {
	href: string
	className?: string
	children?: ReactNode
	role?: string
	onClick?: () => void
	'aria-selected'?: boolean
}

interface I_liquidNavListPanelProps {
	items: readonly I_liquidNavListPanelItem[]
	selectedKey: string
	onSelect: (value: string) => void
	linkComponent?: ElementType<I_liquidNavListLinkProps>
	className?: string
	ariaLabel?: string
}

export const LiquidNavListPanel = memo(
	({ items, selectedKey, onSelect, linkComponent: LinkComponent = 'a', className, ariaLabel }: I_liquidNavListPanelProps) => (
		<LiquidContainer.section role='listbox' aria-label={ariaLabel} className={cx(s.shell, className)}>
			{items.map((item) => {
				const isSelected = item.value === selectedKey
				const Icon = item.icon

				return (
					<LinkComponent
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
					</LinkComponent>
				)
			})}
		</LiquidContainer.section>
	)
) as (props: I_liquidNavListPanelProps) => ReactNode
