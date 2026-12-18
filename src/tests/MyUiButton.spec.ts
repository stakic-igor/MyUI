import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import UiButton from '@/components/MyUi/MyUiButton.vue'

describe('UiButton', () => {
  it('renders button with text in default slot', () => {
    const wrapper = mount(UiButton, { slots: { default: 'Click me' } })
    expect(wrapper.text()).toContain('Click me')
  })
})
