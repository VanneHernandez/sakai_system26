import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';

interface WorkOrderSummary {
    code: string;
    customer: string;
    equipment: string;
    status: string;
    technician: string;
}

@Component({
    selector: 'app-dashboard',
    standalone: true,
    template: `
        <div class="flex flex-col gap-6">
            <div>
                <h1 class="text-3xl font-semibold text-surface-900 dark:text-surface-0 mb-2">Dashboard</h1>
                <p class="text-muted-color m-0">Resumen general de la operación del taller.</p>
            </div>

            <div class="grid grid-cols-12 gap-6">
                @for (stat of stats; track stat.label) {
                    <div class="col-span-12 sm:col-span-6 xl:col-span-3">
                        <div class="card mb-0">
                            <div class="flex justify-between mb-4">
                                <div>
                                    <span class="block text-muted-color font-medium mb-2">{{ stat.label }}</span>
                                    <div class="text-surface-900 dark:text-surface-0 font-medium text-2xl">{{ stat.value }}</div>
                                </div>
                                <div class="flex items-center justify-center bg-primary-100 dark:bg-primary-400/10 rounded-border" style="width: 2.5rem; height: 2.5rem">
                                    <i [class]="stat.icon + ' text-primary text-xl'" aria-hidden="true"></i>
                                </div>
                            </div>
                            <span class="text-muted-color">{{ stat.description }}</span>
                        </div>
                    </div>
                }
            </div>

            <div class="grid grid-cols-12 gap-6">
                <div class="col-span-12 xl:col-span-8">
                    <div class="card">
                        <div class="flex items-center justify-between mb-5">
                            <div>
                                <h2 class="text-xl font-semibold text-surface-900 dark:text-surface-0 m-0">Órdenes de trabajo recientes</h2>
                                <p class="text-muted-color mt-2 mb-0">Seguimiento de las órdenes activas del taller.</p>
                            </div>
                            <button pButton type="button" label="Ver todas" text></button>
                        </div>

                        <div class="overflow-x-auto">
                            <table class="w-full">
                                <thead>
                                    <tr class="border-b border-surface">
                                        <th class="text-left p-3 text-muted-color font-medium">OT</th>
                                        <th class="text-left p-3 text-muted-color font-medium">Cliente</th>
                                        <th class="text-left p-3 text-muted-color font-medium">Equipo</th>
                                        <th class="text-left p-3 text-muted-color font-medium">Estado</th>
                                        <th class="text-left p-3 text-muted-color font-medium">Técnico</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @for (order of recentOrders; track order.code) {
                                        <tr class="border-b border-surface last:border-b-0">
                                            <td class="p-3 font-medium">{{ order.code }}</td>
                                            <td class="p-3">{{ order.customer }}</td>
                                            <td class="p-3">{{ order.equipment }}</td>
                                            <td class="p-3">
                                                <span class="px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-700 dark:bg-primary-400/10 dark:text-primary-300">{{ order.status }}</span>
                                            </td>
                                            <td class="p-3">{{ order.technician }}</td>
                                        </tr>
                                    }
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div class="col-span-12 xl:col-span-4">
                    <div class="card">
                        <h2 class="text-xl font-semibold text-surface-900 dark:text-surface-0 m-0">Alertas de inventario</h2>
                        <p class="text-muted-color mt-2 mb-5">Productos que requieren atención.</p>

                        @for (item of lowStock; track item.name) {
                            <div class="flex items-center justify-between py-3 border-b border-surface last:border-b-0">
                                <div>
                                    <div class="font-medium text-surface-900 dark:text-surface-0">{{ item.name }}</div>
                                    <div class="text-sm text-muted-color">Mínimo: {{ item.minimum }} unidades</div>
                                </div>
                                <span class="font-semibold text-orange-500">{{ item.stock }}</span>
                            </div>
                        }
                    </div>

                    <div class="card mt-6">
                        <h2 class="text-xl font-semibold text-surface-900 dark:text-surface-0 m-0">Actividad reciente</h2>
                        <div class="mt-5 flex flex-col gap-4">
                            @for (activity of activities; track activity.text) {
                                <div class="flex gap-3">
                                    <div class="flex items-center justify-center rounded-full bg-primary-100 dark:bg-primary-400/10" style="width: 2.25rem; height: 2.25rem">
                                        <i [class]="activity.icon + ' text-primary'" aria-hidden="true"></i>
                                    </div>
                                    <div>
                                        <div class="font-medium text-surface-900 dark:text-surface-0">{{ activity.text }}</div>
                                        <div class="text-sm text-muted-color">{{ activity.time }}</div>
                                    </div>
                                </div>
                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,
    imports: [ButtonModule]
})
export class Dashboard {
    stats = [
        { label: 'OT abiertas', value: '24', description: 'Órdenes actualmente abiertas', icon: 'pi pi-wrench' },
        { label: 'En reparación', value: '12', description: 'Equipos en proceso de reparación', icon: 'pi pi-cog' },
        { label: 'Por entregar', value: '7', description: 'Equipos listos para entrega', icon: 'pi pi-check-circle' },
        { label: 'Stock bajo', value: '5', description: 'Consumibles bajo mínimo', icon: 'pi pi-box' }
    ];

    recentOrders: WorkOrderSummary[] = [
        { code: 'OT-000125', customer: 'Juan Pérez', equipment: 'Dell Latitude 5420', status: 'En reparación', technician: 'Carlos' },
        { code: 'OT-000124', customer: 'Ana López', equipment: 'HP ProBook 450', status: 'En diagnóstico', technician: 'Pedro' },
        { code: 'OT-000123', customer: 'María García', equipment: 'Lenovo ThinkPad E14', status: 'Listo para entrega', technician: 'Carlos' },
        { code: 'OT-000122', customer: 'Comercial ABC', equipment: 'Impresora Epson L3250', status: 'Esperando aprobación', technician: 'Pedro' }
    ];

    lowStock = [
        { name: 'Pasta térmica', stock: 2, minimum: 5 },
        { name: 'Cable SATA', stock: 3, minimum: 10 },
        { name: 'Fuente 19V 3.42A', stock: 1, minimum: 4 }
    ];

    activities = [
        { text: 'OT-000125 pasó a reparación', time: 'Hace 10 minutos', icon: 'pi pi-wrench' },
        { text: 'Se registró un nuevo cliente', time: 'Hace 35 minutos', icon: 'pi pi-user-plus' },
        { text: 'OT-000123 quedó lista para entrega', time: 'Hace 1 hora', icon: 'pi pi-check' }
    ];
}
