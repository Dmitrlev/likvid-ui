import { memo, type ReactNode } from 'react'
import { cx } from '../../utils/cx.js'
import { LiquidContainer } from '../LiquidContainer/index.js'
import s from './liquidSelectPanel.module.css'

export interface I_liquidSelectPanelItem {
	value: string
	label: string
	icon?: () => JSX.Element
	trailing?: string
}

interface I_liquidSelectPanelProps {
	items: readonly I_liquidSelectPanelItem[]
	selectedKey?: string
	onSelect: (value: string) => void
	className?: string
	ariaLabel?: string
}

export const LiquidSelectPanel = memo(
	({ items, selectedKey, onSelect, className, ariaLabel }: I_liquidSelectPanelProps) => (
		<LiquidContainer.section role='listbox' aria-label={ariaLabel} className={cx(s.shell, className)}>
			{items.map((item) => {
				const isSelected = item.value === selectedKey
				const Icon = item.icon

				return (
					<button
						type='button'
						key={item.value}
						role='option'
						aria-selected={isSelected}
						className={cx(s.row, isSelected && s.rowSelected)}
						onClick={() => onSelect(item.value)}
					>
						{Icon ? (
							<span className={s.icon}>
								<Icon />
							</span>
						) : null}
						<p className={s.label}>{item.label}</p>
						{item.trailing ? <span className={s.trailing}>{item.trailing}</span> : null}
					</button>
				)
			})}
		</LiquidContainer.section>
	)
) as (props: I_liquidSelectPanelProps) => ReactNode
