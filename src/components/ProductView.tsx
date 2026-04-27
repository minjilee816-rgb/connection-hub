import { ThemeProvider } from '@design-systems/theme'
import { ColorScheme } from '@ids-tokens/enums'
import { H2, B2 } from '@ids-ts/typography'
import { Button } from '@ids-ts/button'
import { Close } from '@design-systems/icons'
import { ConnectionHub } from './ConnectionHub'
import { QuickBooksShell } from './QuickBooksShell'
import type { Product } from './ProductLanding'
import styles from './ProductView.module.css'

interface ProductViewProps {
  product: Product
  onBack: () => void
}

const BRAND: Record<
  Product,
  { theme: 'quickbooks' | 'turbotax' | 'intuit'; name: string; mark: string; markClass: string }
> = {
  quickbooks: {
    theme: 'quickbooks',
    name: 'QuickBooks',
    mark: 'qb',
    markClass: 'brandQb',
  },
  turbotax: {
    theme: 'turbotax',
    name: 'TurboTax',
    mark: 'tt',
    markClass: 'brandTt',
  },
  creditkarma: {
    theme: 'intuit',
    name: 'Credit Karma',
    mark: 'ck',
    markClass: 'brandCk',
  },
}

export function ProductView({ product, onBack }: ProductViewProps) {
  const brand = BRAND[product]
  const isComingSoon = product === 'creditkarma'
  const isQuickBooks = product === 'quickbooks'

  if (isQuickBooks) {
    return (
      <ThemeProvider scope theme={brand.theme} colorScheme={ColorScheme.LIGHT}>
        <QuickBooksShell onClose={onBack}>
          <ConnectionHub product={product} />
        </QuickBooksShell>
      </ThemeProvider>
    )
  }

  return (
    <ThemeProvider scope theme={brand.theme} colorScheme={ColorScheme.LIGHT}>
      <div className={styles.wrapper}>
        <div className={styles.topBar}>
          <div className={styles.brand}>
            <div
              className={`${styles.brandMark} ${styles[brand.markClass]}`}
              aria-hidden="true"
            >
              {brand.mark}
            </div>
            <B2 as="span" className={styles.brandName}>
              {brand.name}
            </B2>
          </div>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onBack}
            aria-label="Close and return to product selection"
          >
            <Close size="small" />
          </button>
        </div>

        {isComingSoon ? (
          <div className={styles.comingSoon}>
            <div className={styles.comingSoonIcon} aria-hidden="true">
              ck
            </div>
            <H2 className={styles.comingSoonTitle}>Credit Karma is coming soon</H2>
            <B2 as="p" className={styles.comingSoonBody}>
              We're bringing the Connection Hub to Credit Karma shortly. Check
              back soon to manage your linked accounts here.
            </B2>
            <Button priority="secondary" size="medium" onClick={onBack}>
              Back to products
            </Button>
          </div>
        ) : (
          <ConnectionHub product={product} />
        )}
      </div>
    </ThemeProvider>
  )
}
