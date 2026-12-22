<template>
  <div class="">
    <Breadcrumb title="Mis anuncios" :items="items" />
    <div class="row justify-content-between">
      <div class="row" v-if="anuncio">
        <div class="col-md-7">
          <div class="card card-flush h-xl-100">
            <div class="card-header pt-7 mb-7">
              <h3 class="card-title align-items-start flex-column">
                Tabla de datos del anuncio
              </h3>
            </div>
            <div class="card-body d-flex align-items-start pt-0">
              <table class="table table-row-dashed align-middle gs-0 gy-3 my-0">
                <thead>
                  <tr class="fs-7 fw-bold text-gray-400 border-bottom-0">
                    <th>Variable</th>
                    <th>Clics totales en la semana</th>
                    <th>Clics con solicitud</th>
                    <th>Clics sin solicitud</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Número bruto</td>
                    <td>
                      {{ totalClicks }}
                    </td>
                    <td>
                      {{ totalCitas }}
                    </td>
                    <td>
                      {{ totalClicks - totalCitas }}
                    </td>
                  </tr>
                  <tr>
                    <td>Porcentaje</td>
                    <td>
                      {{ Math.round((totalClicks / totalClicks) * 100) }}%
                    </td>
                    <td>{{ Math.round((totalCitas / totalClicks) * 100) }}%</td>
                    <td>
                      {{
                        Math.round(
                          ((totalClicks - totalCitas) / totalClicks) * 100
                        )
                      }}%
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div class="col-md-5">
          <div class="card card-flush h-xl-100">
            <div class="card-header pt-7 mb-7">
              <h3 class="card-title align-items-start flex-column">
                Porcentaje de clicks del:
                {{ $moment(startOfWeek).format("YYYY-MM-DD") }} al
                {{ $moment(endOfWeek).format("YYYY-MM-DD") }}
              </h3>
            </div>
            <div
              class="card-body d-flex align-items-center justify-content-center pt-0"
            >
              <Doughnut :data="chartData" />
            </div>
          </div>
        </div>
        <div class="col-md-12 mt-3">
          <div class="card card-flush h-xl-100">
            <div class="card-header pt-7 mb-7">
              <h3 class="card-title align-items-start flex-column">
                Clics del anuncio
              </h3>
              <form @submit.prevent="getGraph()" class="w-100">
                <div
                  class="row w-100 d-flex gap-3 justify-content-start align-items-center"
                >
                  <div class="col-3">
                    <label for="">Formato de tiempo</label>
                    <b-select
                      v-model="form.type_graph"
                      :options="type_graphs"
                    />
                  </div>
                  <div class="col-3" v-if="form.type_graph !== ''">
                    <label class="d-block" for="">Días</label>
                    <date-range-picker
                      ref="picker"
                      :showWeekNumbers="true"
                      :locale-data="{
                        firstDay: 1,
                        format: 'dd-mm-yyyy HH:mm:ss',
                      }"
                      :date-format="dateFormat"
                      v-model="form.range"
                    >
                      <template v-slot:input="picker" style="min-width: 350px">
                        {{ picker.startDate }} -
                        {{ picker.endDate }}
                      </template>
                    </date-range-picker>
                  </div>
                  <div class="col-3">
                    <button class="btn btn-primary">Filtrar</button>
                  </div>
                </div>
              </form>
            </div>
            <div
              class="card-body d-flex align-items-center justify-content-center pt-0"
            >
              <LineChart :data="lineDataChart" class="w-100" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Swal from "sweetalert2";
import DateRangePicker from "vue2-daterange-picker";
import moment from "moment";
import "vue2-daterange-picker/dist/vue2-daterange-picker.css";

export default {
  name: "Ads",
  layout: "profile",
  components: { DateRangePicker },
  asyncData({ route, params }) {
    const id = params.id;

    return { id };
  },
  data() {
    return {
      form: {
        type_graph: "",
        range: {},
      },
      anuncio: {},
      totalClicks: 0,
      totalCitas: 0,
      loading: false,
      startOfWeek: "",
      endOfWeek: "",
      lineDataChart: {},
      type_graphs: [
        { label: "Dias", text: "Día" },
        { label: "Semana", text: "Semana" },
      ],
      items: [
        {
          text: "Inicio",
          link: "/home",
        },
        {
          text: "Impacto",
          link: "",
        },
      ],
    };
  },
  computed: {
    chartData() {
      return {
        labels: ["No envio de solicitud", "Envio de solicitud"],
        datasets: [
          {
            data: [this.totalClicks, this.totalCitas],
            backgroundColor: ["#0077b6", "#e07a5f"],
            borderWidth: 1,
          },
        ],
      };
    },
  },
  mounted() {
    this.getAnuncio();
    this.getGraph();
  },
  methods: {
    dateFormat(classes, date) {
      const days = this.form.type_graph == "Dias" ? 90 : 84;
      if (!classes.disabled) {
        classes.disabled = date.getTime() < moment().subtract(days, "days");
      }
      return classes;
    },
    async getGraph() {
      try {
        const { data } = await this.$store.dispatch("anuncios/getLinearGraph", {
          _id: this.id,
          ...this.form,
        });
        this.lineDataChart = {
          labels: data.labels,
          datasets: [
            {
              data: data.values,
              fill: false,
              borderColor: "rgb(75, 192, 192)",
              tension: 0.1,
            },
          ],
        };
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
    async getAnuncio() {
      this.loading = true;
      try {
        const { data } = await this.$store.dispatch(
          "anuncios/getImpacto",
          this.id
        );
        this.anuncio = data;
        this.totalClicks = data.anuncio.clicks.length;
        this.totalCitas = data.citas.length;
        this.startOfWeek = data.dates.startOfWeek;
        this.endOfWeek = data.dates.endOfWeek;
        this.loading = false;
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
  },
};
</script>
