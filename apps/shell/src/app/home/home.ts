import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  Component,
  OnInit,
  AfterViewInit,
  OnDestroy,
  ChangeDetectorRef,
} from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
})
export class Home implements OnInit, AfterViewInit, OnDestroy {
  map: L.Map | undefined;
  userMarker: L.Marker | undefined;
  defaultCoords: L.LatLngExpression = [12.9716, 77.5946]; // Bangalore fallback
  isMapLoaded = false;

  constructor(private cd: ChangeDetectorRef) {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    // Ensure DOM rendered before creating map (helps when inside tabs/modals)
    setTimeout(() => this.initMap(), 0);
  }

  initMap() {
    try {
      // Fix marker icon URLs (point to assets folder where you copied images)
      // Ensure you've copied the three image files from node_modules/leaflet/dist/images to src/assets/leaflet
      const iconRetinaUrl = 'assets/leaflet/marker-icon-2x.png';
      const iconUrl = 'assets/leaflet/marker-icon.png';
      const shadowUrl = 'assets/leaflet/marker-shadow.png';

      L.Icon.Default.mergeOptions({
        iconRetinaUrl,
        iconUrl,
        shadowUrl,
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        tooltipAnchor: [16, -28],
        shadowSize: [41, 41],
      });

      // ensure element exists (throws if element id missing)
      const mapEl = document.getElementById('homeMap');
      if (!mapEl) {
        console.error('Map container #homeMap not found in DOM');
        return;
      }

      this.map = L.map('homeMap', { zoomControl: true, attributionControl: true }).setView(
        this.defaultCoords,
        13
      );

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(this.map);

      setTimeout(() => {
        this.map?.invalidateSize();
      }, 200);

      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const coords: L.LatLngExpression = [pos.coords.latitude, pos.coords.longitude];
            this.map?.setView(coords, 14);
            this.addOrMoveUserMarker(coords, 'You are here');
            this.isMapLoaded = true;
            this.cd.detectChanges();
          },
          (err) => {
            console.warn('Geolocation failed', err);
            this.addOrMoveUserMarker(this.defaultCoords, 'Default location');
            this.isMapLoaded = true;
            this.cd.detectChanges();
          },
          { timeout: 5000 }
        );
      } else {
        this.addOrMoveUserMarker(this.defaultCoords, 'Default location');
        this.isMapLoaded = true;
        this.cd.detectChanges();
      }

      // Example: click map to place pickup marker
      this.map.on('click', (e: L.LeafletMouseEvent) => {
        const latlng = e.latlng;
        this.addOrMoveUserMarker([latlng.lat, latlng.lng], 'Pickup here');
      });
    } catch (e) {
      console.error('Map init failed', e);
    }
  }

  private addOrMoveUserMarker(coords: L.LatLngExpression, popupText = '') {
    if (!this.map) {
      console.warn('Map not initialized yet - cannot add/move marker');
      return;
    }

    if (this.userMarker) {
      this.userMarker.setLatLng(coords);
      if (popupText) {
        this.userMarker.bindPopup(popupText).openPopup();
      }
    } else {
      this.userMarker = L.marker(coords).addTo(this.map).bindPopup(popupText).openPopup();
    }
  }

  onSearchPickup(pickup: string) {
    console.log('pickup', pickup);
  }

  onRequestRide() {
    console.log('Requesting ride...');
  }

  ngOnDestroy(): void {
    if (this.map) {
      this.map.remove();
    }
  }
}