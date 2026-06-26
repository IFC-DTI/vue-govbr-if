import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import ViewPaginaInicial from '@/views/ViewPaginaInicial.vue'

describe('ViewPaginaInicial', () => {
  it('renders properly', () => {
    const wrapper = mount(ViewPaginaInicial, { props: { msg: 'Hello Vitest' } })
    expect(wrapper.text()).toContain('Hello Vitest')
  })
})
