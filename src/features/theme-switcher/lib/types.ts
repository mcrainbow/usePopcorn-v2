import { THEMES } from '../constants/constants'

export type Theme = (typeof THEMES)[keyof typeof THEMES]
