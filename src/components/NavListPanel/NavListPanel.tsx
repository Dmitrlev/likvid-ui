'use client'

import { memo } from 'react'
import { cx } from '../../utils/cx.js'
import s from './navListPanel.module.css'

export interface I_navListPanelItem {
	value: string
	label: string
	icon: () => JSX.Element
	href: string
	trailing?: string
}

interface I_navListPanelProps {
	items: readonly I_navListPanelItem[]
	className?: string
	ariaLabel?: string
}

export const NavListPanel = memo(({
	items,
	className,
	ariaLabel
}: I_navListPanelProps) => {
	return (
		<div
			role='list'
			aria-label={ariaLabel}
			className={cx(s.card, className)}
		>
			{items.map(item => {
				const Icon = item.icon

				const content = (
					<>
						<span className={s.icon} aria-hidden='true'>
							<Icon />
						</span>
						<p className={s.label}>{item.label}</p>
						<span className={s.spacer} />
						{item.trailing ? <span className={s.trailing}>{item.trailing}</span> : null}
						<svg
							className={s.chevron}
							viewBox='0 0 16 16'
							fill='none'
							stroke='currentColor'
							strokeWidth={1.5}
							strokeLinecap='round'
							strokeLinejoin='round'
							aria-hidden='true'
						>
							<path d='M6 4l4 4-4 4' />
						</svg>
					</>
				)

				return (
					<a
						key={item.value}
						href={item.href}
						className={s.row}
					>
						{content}
					</a>
				)
			})}
		</div>
	)
})
