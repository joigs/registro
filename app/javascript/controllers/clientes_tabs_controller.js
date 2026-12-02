import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
    static targets = ["tab", "panel"]

    connect() { this.show("todos") }

    select(event) { this.show(event.currentTarget.dataset.tab) }

    show(name) {
        this.tabTargets.forEach((t) => {
            const on = t.dataset.tab === name
            t.setAttribute("aria-selected", on)
            t.classList.toggle("bg-blue-600", on)
            t.classList.toggle("text-white", on)
            t.classList.toggle("bg-gray-100", !on)
            t.classList.toggle("dark:bg-slate-800", !on)
        })
        this.panelTargets.forEach((p) => {
            const off = p.dataset.tab !== name
            p.hidden = off
            p.classList.toggle("hidden", off)
        })
    }
}