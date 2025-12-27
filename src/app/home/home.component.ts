import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimelineModule } from 'primeng/timeline';
import { CardModule } from 'primeng/card';
import { AnimateOnScrollModule } from 'primeng/animateonscroll';
import { ScrollTopModule } from 'primeng/scrolltop';
import { ButtonModule } from 'primeng/button';

interface Service {
    icon: string;
    title: string;
    description: string;
    features: string[];
}

interface TimelineEvent {
    status: string;
    title: string;
    description: string;
    icon: string;
    color: string;
}

@Component({
    selector: 'app-home',
    imports: [
        CommonModule,
        TimelineModule,
        CardModule,
        AnimateOnScrollModule,
        ScrollTopModule,
        ButtonModule
    ],
    templateUrl: './home.component.html',
    styleUrl: './home.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
    protected readonly services = signal<Service[]>([
        {
            icon: 'pi pi-send',
            title: 'AIR FREIGHT',
            description: 'We provide regular air connections between all major trading venues in the world – providing rates and schedules from various airlines.',
            features: [
                'Fresh fishes',
                'Vegetables',
                'Fruits',
                'Dangerous goods',
                'Valuable items',
                'Perishable shipments',
                'Professional Packing'
            ]
        },
        {
            icon: 'pi pi-directions',
            title: 'SEA FREIGHT',
            description: 'Specialized company in the field of shipping where we provide all marine services and transport of goods between all seaports worldwide.',
            features: [
                'Dry Bulk Carriers',
                'General Cargo Carriers',
                'Container Carriers',
                'Chemical Tankers',
                'Others'
            ]
        },
        {
            icon: 'pi pi-shield',
            title: 'CUSTOMS CLEARANCE',
            description: 'Our professional customs clearance team at the highest level of efficiency and skill in the completion of all customs procedures.',
            features: [
                'Regular inbound shipments',
                'Regular outbound shipments',
                'Storage and unloading',
                'Transportation services'
            ]
        },
        {
            icon: 'pi pi-truck',
            title: 'ROAD FREIGHT',
            description: 'Provision and management of services for all modes of transport to achieve safer, faster, and more economical movement of goods.',
            features: [
                'Customs bonded transportation',
                'Various Value Added Services',
                'Customs Brokerage Services',
                'Container transport (all types)'
            ]
        }
    ]);

    protected readonly timeline = signal<TimelineEvent[]>([
        {
            status: 'Origin',
            title: 'Shipment Preparation',
            description: 'Pre-shipment planning and packaging',
            icon: 'pi pi-box',
            color: '#3b82f6'
        },
        {
            status: 'In Transit',
            title: 'Global Network',
            description: 'Transport via air, sea, or land',
            icon: 'pi pi-globe',
            color: '#10b981'
        },
        {
            status: 'Customs',
            title: 'Clearance Process',
            description: 'Professional customs handling',
            icon: 'pi pi-verified',
            color: '#f59e0b'
        },
        {
            status: 'Destination',
            title: 'On-Time Delivery',
            description: 'Safe delivery to your doorstep',
            icon: 'pi pi-check-circle',
            color: '#8b5cf6'
        }
    ]);

    protected readonly whyChooseUs = signal([
        {
            icon: 'pi pi-clock',
            title: '20+ Years Experience',
            description: 'Expert knowledge in freight forwarding'
        },
        {
            icon: 'pi pi-globe',
            title: '200+ Destinations',
            description: 'Worldwide shipping coverage'
        },
        {
            icon: 'pi pi-dollar',
            title: 'Best Rates',
            description: 'Cost-effective solutions'
        },
        {
            icon: 'pi pi-star',
            title: 'Premium Quality',
            description: 'Highest quality service guaranteed'
        }
    ]);

    scrollToSection(sectionId: string): void {
        const element = document.getElementById(sectionId);
        element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}
