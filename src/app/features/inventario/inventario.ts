import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
    selector: 'app-inventario',
    standalone: true,
    template: `
        <div class="card">
            <div class="flex items-center justify-between mb-6">
                <div>
                    <h2 class="text-2xl font-semibold text-surface-900 dark:text-surface-0 mb-2">Inventario</h2>
                    <p class="text-muted-color m-0">Consumibles, entradas, salidas, ajustes y kardex.</p>
                </div>
                <button pButton type="button" label="Nuevo consumible" icon="pi pi-plus"></button>
            </div>
            <div class="border border-surface rounded-border p-6 text-muted-color">Módulo en construcción.</div>
        </div>
    `,
    imports: [ButtonModule]
})
export class Inventario {}
