<template>
  <div>
    <input class="form-control" id="searchTextField" type="text" size="100" />
    <div class="w-full py-5 mx-auto" v-if="!loading">
      <GMap
        style="height: 100%"
        :center="centerMap"
        :zoom="15"
        :options="{
          disableDefaultUI: true,
          zoomControl: false,
          streetViewControl: false,
          mapTypeControl: false,
          scaleControl: false,
          zoomControl: false,
          fullscreenControl: false,
          mapTypeControl: false,
        }"
        ref="locationPicker"
      >
        <GMapMarker
          :key="index"
          v-for="(m, index) in markers"
          :position="m.position"
          :options="{ draggable: true }"
        />
      </GMap>
    </div>

    <button
      class="btn btn-primary mt-4"
      type="button"
      @click="updateLocation()"
    >
      Seleccionar ubicación
    </button>
  </div>
</template>

<style>
.pac-container {
  z-index: 10000 !important;
}
</style>

<script>
export default {
  props: {
    currentLocation: {
      type: Object,
      default: {
        lat: 19.4326,
        lng: -99.1332,
      },
    },
  },
  data() {
    return {
      loading: false,
      address: null,
      lat: null,
      lng: null,
      locationPicker: null,
      centerMap: { lat: 19.4326077, lng: -99.133208 },
      markers: [
        {
          position: {
            lat: 19.4326077,
            lng: -99.133208,
          },
        },
      ],
    };
  },
  mounted: function () {
    this.initMap();
  },
  methods: {
    initMap() {
      if (this.currentLocation) {
        this.centerMap = this.currentLocation;
        this.markers = [{ position: this.currentLocation }];
      }
      var defaultBounds = new google.maps.LatLngBounds(
        new google.maps.LatLng(19.4326077, -99.133208)
      );
      var input = document.getElementById("searchTextField");
      var options = {
        componentRestrictions: {},
        fields: ["address_components", "geometry"],
        types: ["address"],
      };
      this.autocomplete = new google.maps.places.Autocomplete(input, options);
      this.autocomplete.addListener("place_changed", this.fillInAddress);
    },
    fillInAddress() {
      this.place = this.autocomplete.getPlace();
      if (this.place.geometry) {
        const lat = this.place.geometry.location.lat();
        const lng = this.place.geometry.location.lng();
        this.address = this.place.address_components[0].long_name;
        this.centerMap = { lat, lng };
        this.markers = [
          {
            position: {
              lat: lat,
              lng: lng,
            },
          },
        ];
        this.$refs.locationPicker.map.setCenter(this.centerMap);
        this.$refs.locationPicker.markers[0].setPosition({ lat, lng });
      }
    },
    updateLocation() {
      this.lat = this.$refs.locationPicker.markers[0].position.lat();
      this.lng = this.$refs.locationPicker.markers[0].position.lng();
      this.$emit("setLocation", {
        lat: this.lat,
        lng: this.lng,
        address: this.address,
      });
    },
  },
};
</script>
