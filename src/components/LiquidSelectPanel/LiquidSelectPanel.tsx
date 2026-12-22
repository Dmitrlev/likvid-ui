import { memo, type ReactNode } from 'react'
import { cx } from '../../utils/cx.js'
import { LiquidContainer } from '../LiquidContainer/index.js'
import s from './liquidSelectPanel.module.css'

export interface I_liquidSelectPanelItem {
	value: string
	label: string
}

interface I_liquidSelectPanelProps {
	items: readonly I_liquidSelectPanelItem[]
	onSelect: (value: string) => void
	className?: string
	ariaLabel?: string
}

export const LiquidSelectPanel = memo(
	({ items, onSelect, className, ariaLabel }: I_liquidSelectPanelProps) => (
		<LiquidContainer.section role='listbox' aria-label={ariaLabel} className={cx(s.shell, className)}>
			{items.map((item) => (
				<button
					type='button'
					key={item.value}
					role='option'
					className={s.row}
					onClick={() => onSelect(item.value)}
				>
					<p className={s.label}>{item.label}</p>
				</button>
			))}
		</LiquidContainer.section>
	)
) as (props: I_liquidSelectPanelProps) => ReactNode
