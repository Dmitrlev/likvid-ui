'use client'

import { memo, type ElementType, type ReactNode } from 'react'
import { cx } from '../../utils/cx.js'
import s from './navListPanel.module.css'

export interface I_navListPanelItem {
	value: string
	label: string
	icon: () => JSX.Element
	href: string
	trailing?: string
}

/* contract for a custom link renderer (react-router NavLink, next Link, etc.);
   pass a component that forwards href/className/children to your router's link */
export interface I_navListLinkProps {
	href: string
	className?: string
	children?: ReactNode
}

interface I_navListPanelProps {
	items: readonly I_navListPanelItem[]
	linkComponent?: ElementType<I_navListLinkProps>
	className?: string
	ariaLabel?: string
}

export const NavListPanel = memo(({
	items,
	linkComponent: LinkComponent = 'a',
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
					<LinkComponent
						key={item.value}
						href={item.href}
						className={s.row}
					>
						{content}
					</LinkComponent>
				)
			})}
		</div>
	)
})
