export class AccessibilityManager {
  private static instance: AccessibilityManager
  private focusTrapStack: HTMLElement[] = []

  static getInstance(): AccessibilityManager {
    if (!AccessibilityManager.instance) {
      AccessibilityManager.instance = new AccessibilityManager()
    }
    return AccessibilityManager.instance
  }

  // Manage focus for modals and dialogs
  trapFocus(element: HTMLElement) {
    this.focusTrapStack.push(element)
    this.setFocusTrap(element)
  }

  releaseFocus() {
    this.focusTrapStack.pop()
    const previousElement = this.focusTrapStack[this.focusTrapStack.length - 1]
    if (previousElement) {
      this.setFocusTrap(previousElement)
    } else {
      this.removeFocusTrap()
    }
  }

  private setFocusTrap(element: HTMLElement) {
    const focusableElements = this.getFocusableElements(element)
    if (focusableElements.length === 0) return

    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    // Focus the first element
    firstElement.focus()

    // Handle Tab key
    const handleTabKey = (e: Event) => {
      const keyEvent = e as KeyboardEvent
      if (keyEvent.key !== 'Tab') return

      if (keyEvent.shiftKey) {
        // Shift + Tab
        if (document.activeElement === firstElement) {
          keyEvent.preventDefault()
          lastElement.focus()
        }
      } else {
        // Tab
        if (document.activeElement === lastElement) {
          keyEvent.preventDefault()
          firstElement.focus()
        }
      }
    }

    element.addEventListener('keydown', handleTabKey as EventListener)
    element.dataset.focusTrapActive = 'true'
  }

  private removeFocusTrap() {
    document.querySelectorAll('[data-focus-trap-active]').forEach(element => {
      element.removeAttribute('data-focus-trap-active')
      element.removeEventListener('keydown', this.handleTabKey)
    })
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  private handleTabKey = (_e: Event) => {
    // This will be replaced by the actual handler in setFocusTrap
  }

  private getFocusableElements(element: HTMLElement): HTMLElement[] {
    const focusableSelectors = [
      'a[href]',
      'button:not([disabled])',
      'input:not([disabled]):not([type="hidden"])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
      '[contenteditable="true"]'
    ].join(', ')

    return Array.from(element.querySelectorAll(focusableSelectors))
      .filter(el => {
        const element = el as HTMLElement
        return element.offsetWidth > 0 || element.offsetHeight > 0 || element === document.activeElement
      }) as HTMLElement[]
  }

  // Announce messages to screen readers
  announceMessage(message: string, priority: 'polite' | 'assertive' = 'polite') {
    const announcer = this.getOrCreateAnnouncer(priority)
    announcer.textContent = message

    // Clear the message after a short delay to ensure it's read
    setTimeout(() => {
      announcer.textContent = ''
    }, 1000)
  }

  private getOrCreateAnnouncer(priority: 'polite' | 'assertive'): HTMLElement {
    const id = `aria-announcer-${priority}`
    let announcer = document.getElementById(id)

    if (!announcer) {
      announcer = document.createElement('div')
      announcer.id = id
      announcer.setAttribute('aria-live', priority)
      announcer.setAttribute('aria-atomic', 'true')
      announcer.style.cssText = `
        position: absolute;
        left: -10000px;
        width: 1px;
        height: 1px;
        overflow: hidden;
      `
      document.body.appendChild(announcer)
    }

    return announcer
  }

  // Enhance form accessibility
  enhanceFormAccessibility(formElement: HTMLFormElement) {
    const inputs = formElement.querySelectorAll('input, select, textarea')

    inputs.forEach(input => {
      const inputElement = input as HTMLInputElement

      // Add required indicator to labels
      if (inputElement.required) {
        const label = formElement.querySelector(`label[for="${inputElement.id}"]`)
        if (label && !label.querySelector('.required-indicator')) {
          const indicator = document.createElement('span')
          indicator.className = 'required-indicator'
          indicator.textContent = ' *'
          indicator.setAttribute('aria-label', 'فیلد اجباری')
          label.appendChild(indicator)
        }
      }

      // Add error message containers
      if (!formElement.querySelector(`#${inputElement.id}-error`)) {
        const errorContainer = document.createElement('div')
        errorContainer.id = `${inputElement.id}-error`
        errorContainer.className = 'field-error'
        errorContainer.setAttribute('role', 'alert')
        errorContainer.style.display = 'none'
        inputElement.parentNode?.insertBefore(errorContainer, inputElement.nextSibling)
      }
    })
  }

  // Show form field error
  showFieldError(fieldId: string, message: string) {
    const field = document.getElementById(fieldId) as HTMLInputElement
    const errorContainer = document.getElementById(`${fieldId}-error`)

    if (field && errorContainer) {
      field.setAttribute('aria-invalid', 'true')
      field.setAttribute('aria-describedby', `${fieldId}-error`)
      errorContainer.textContent = message
      errorContainer.style.display = 'block'
      this.announceMessage(message, 'assertive')
    }
  }

  // Clear form field error
  clearFieldError(fieldId: string) {
    const field = document.getElementById(fieldId) as HTMLInputElement
    const errorContainer = document.getElementById(`${fieldId}-error`)

    if (field && errorContainer) {
      field.removeAttribute('aria-invalid')
      field.removeAttribute('aria-describedby')
      errorContainer.textContent = ''
      errorContainer.style.display = 'none'
    }
  }

  // Enhance button accessibility
  enhanceButtonAccessibility() {
    document.querySelectorAll('[role="button"]:not(button)').forEach(element => {
      const button = element as HTMLElement

      if (!button.hasAttribute('tabindex')) {
        button.setAttribute('tabindex', '0')
      }

      button.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          button.click()
        }
      })
    })
  }

  // Skip to main content link
  addSkipToMainLink() {
    if (document.getElementById('skip-to-main')) return

    const skipLink = document.createElement('a')
    skipLink.id = 'skip-to-main'
    skipLink.href = '#main-content'
    skipLink.textContent = 'پرش به محتوای اصلی'
    skipLink.className = 'skip-link'
    skipLink.style.cssText = `
      position: absolute;
      top: -40px;
      left: 6px;
      background: var(--color-primary);
      color: white;
      padding: 8px;
      z-index: 10000;
      text-decoration: none;
      border-radius: 4px;
      transition: top 0.2s ease;
    `

    skipLink.addEventListener('focus', () => {
      skipLink.style.top = '6px'
    })

    skipLink.addEventListener('blur', () => {
      skipLink.style.top = '-40px'
    })

    document.body.insertBefore(skipLink, document.body.firstChild)

    // Ensure main content area has the ID
    const mainContent = document.querySelector('main, [role="main"], .q-page-container')
    if (mainContent && !mainContent.id) {
      mainContent.id = 'main-content'
    }
  }

  // Detect and announce page changes for SPAs
  announcePageChange(title: string) {
    document.title = title
    this.announceMessage(`صفحه ${title} بارگذاری شد`, 'polite')
  }

  // Handle reduced motion preferences
  respectReducedMotion() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const handleReducedMotion = (e: MediaQueryListEvent | MediaQueryList) => {
      if (e.matches) {
        document.documentElement.classList.add('reduce-motion')
      } else {
        document.documentElement.classList.remove('reduce-motion')
      }
    }

    handleReducedMotion(prefersReducedMotion)
    prefersReducedMotion.addEventListener('change', handleReducedMotion)
  }

  // Initialize accessibility features
  init() {
    this.addSkipToMainLink()
    this.enhanceButtonAccessibility()
    this.respectReducedMotion()

    // Add focus indicators
    const style = document.createElement('style')
    style.textContent = `
      .reduce-motion *,
      .reduce-motion *::before,
      .reduce-motion *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
      }

      .skip-link:focus {
        outline: 2px solid white;
        outline-offset: 2px;
      }

      .required-indicator {
        color: var(--error-500);
        font-weight: bold;
      }

      .field-error {
        color: var(--error-500);
        font-size: 0.875rem;
        margin-top: 0.25rem;
      }

      @media (forced-colors: active) {
        .modern-card {
          border: 1px solid ButtonText;
        }

        .q-btn {
          border: 1px solid ButtonText;
        }
      }
    `
    document.head.appendChild(style)
  }
}