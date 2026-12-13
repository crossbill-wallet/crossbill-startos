import { sdk } from '../sdk'
import { lightningPayments } from './lightningPayments'
import { setPassword } from './setPassword'
import { swapSpending } from './swapSpending'

export const actions = sdk.Actions.of()
  .addAction(setPassword)
  .addAction(lightningPayments)
  .addAction(swapSpending)
