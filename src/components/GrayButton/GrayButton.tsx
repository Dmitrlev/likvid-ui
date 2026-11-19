import {
	forwardRef,
	memo,
	type MouseEventHandler,
	type ReactNode,
	type Ref
} from 'react'
import { cx } from '../../utils/cx.js'
import s from './grayButton.module.css'

interface I_grayButtonProps {
	children?: ReactNode
	className?: string
	title?: string
	href?: string
	disabled?: boolean
	onClick?: MouseEventHandler<Element>
}

/* не-liquid кнопка: серая пилюля по токенам кита, без стекла и фаски;
   ссылка — первичный сценарий, поэтому href рендерит <a> */
const BaseGrayButton = memo(
	forwardRef<HTMLElement, I_grayButtonProps>(function GrayButton(props, ref) {
		const { children, className, title, href, disabled = false, onClick } = props

		const handleClick: MouseEventHandler<Element> = (event) => {
			if (disabled) {
				if (href !== undefined) event.preventDefault()
				return
			}
			onClick?.(event)
		}

		const content = title !== undefined ? title : children

		if (href !== undefined) {
			return (
				<a
					ref={ref as Ref<HTMLAnchorElement>}
					href={href}
					aria-disabled={disabled || undefined}
					onClick={handleClick}
					className={cx(s.wrapper, disabled && s.disabled, className)}
				>
					{content}
				</a>
			)
		}

		return (
			<button
				ref={ref as Ref<HTMLButtonElement>}
				type="button"
				disabled={disabled}
				onClick={handleClick}
				className={cx(s.wrapper, disabled && s.disabled, className)}
			>
				{content}
			</button>
		)
	})
)

BaseGrayButton.displayName = 'GrayButton'

export const GrayButton = BaseGrayButton

export type { I_grayButtonProps }
