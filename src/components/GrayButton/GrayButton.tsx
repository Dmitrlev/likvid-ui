// Single render via createElement: the tag is data ('a' with href, 'button' otherwise),
// so props and ref are spread once, with no duplicated JSX branches.
// The disabled/aria pattern matches LiquidButton verbatim (button identity across the kit).
import {
	createElement,
	forwardRef,
	memo,
	type MouseEventHandler,
	type ReactNode
} from 'react'
import { cx } from '../../utils/cx.js'
import s from './grayButton.module.css'

interface I_grayButtonProps {
	children?: ReactNode
	className?: string
	href?: string
	disabled?: boolean
	onClick?: MouseEventHandler<Element>
}

const BaseGrayButton = memo(
	forwardRef<HTMLElement, I_grayButtonProps>(function GrayButton(props, ref) {
		const { children, className, href, disabled = false, onClick } = props

		const handleClick: MouseEventHandler<Element> = (event) => {
			if (disabled) {
				if (href !== undefined) event.preventDefault()
				return
			}
			onClick?.(event)
		}

		const tag = href !== undefined ? 'a' : 'button'

		return createElement(
			tag,
			{
				ref,
				...(tag === 'a' ? { href } : { type: 'button' }),
				disabled: tag === 'button' ? disabled : undefined,
				'aria-disabled': disabled && tag !== 'a' ? true : undefined,
				onClick: handleClick,
				className: cx(s.wrapper, disabled && s.disabled, className)
			},
			children
		)
	})
)

BaseGrayButton.displayName = 'GrayButton'

export const GrayButton = BaseGrayButton

export type { I_grayButtonProps }
