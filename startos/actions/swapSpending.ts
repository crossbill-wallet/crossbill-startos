import { serverSettingsJson } from '../fileModels/server-settings.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

export const swapSpending = sdk.Action.withoutInput(
  'swap-spending',

  async ({ effects }) => {
    const on = await serverSettingsJson
      .read((s) => s.swapSpending)
      .const(effects)
    return {
      name: on ? i18n('Turn Off Swap Spending') : i18n('Turn On Swap Spending'),
      description: on
        ? i18n(
            'Swap spending is on: the Crossbill page can bid, buy and withdraw through your BasicSwap. Turn it off to refuse those before they reach BasicSwap. The order book, your swaps and the wallets keep showing.',
          )
        : i18n(
            'Swap spending is off: Swap on DEX shows the order book, your swaps and BasicSwap’s wallets, but Crossbill refuses every bid and withdrawal before it reaches BasicSwap. Turn it on to trade and withdraw from the Crossbill page.',
          ),
      warning: on
        ? null
        : i18n(
            'Once this is on, anyone who can sign in to Crossbill can trade with and withdraw from every wallet in your BasicSwap.',
          ),
      allowedStatuses: 'any',
      group: null,
      visibility: 'enabled',
    }
  },

  async ({ effects }) => {
    const on = await serverSettingsJson.read((s) => s.swapSpending).once()
    await serverSettingsJson.merge(effects, { swapSpending: !on })
    return {
      version: '1',
      title: on ? i18n('Swap Spending Off') : i18n('Swap Spending On'),
      message: on
        ? i18n('Crossbill now refuses every bid and withdrawal in Swap on DEX.')
        : i18n('Swap on DEX can now bid and withdraw, straight away.'),
      result: null,
    }
  },
)
