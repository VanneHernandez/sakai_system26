import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
    selector: 'app-ordenes-trabajo',
    standalone: true,
    template: `
        <div class="card">
            <div class="flex items-center justify-between mb-6">
                <div>
                    <h2 class="text-2xl font-semibold text-surface-900 dark:text-surface-0 mb-2">Órdenes de trabajo</h2>
                    <p class="text-muted-color m-0">Recepción, diagnóstico, reparación y entrega de equipos.</p>
                </div>
                <button pButton type="button" label="Nueva OT" icon="pi pi-plus"></button>
            </div>
            <div class="border border-surface rounded-border p-6 text-muted-color">Módulo en construcción.</div>
        </div>
    `,
    imports: [ButtonModule]
})
export class OrdenesTrabajo {}
