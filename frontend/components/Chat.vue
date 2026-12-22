<template>
  <div class="">
    <Breadcrumb title="Mis mensajes" :items="items" />
    <div class="row justify-content-between">
      <div class="w-100">
        <AlertWarning v-if="chats.length < 1" error="No tienes mensajes" />
      </div>
      <div class="d-flex flex-column flex-lg-row" v-if="chats.length > 0">
        <div
          class="flex-column flex-lg-row-auto w-100 w-lg-300px w-xl-400px mb-10 mb-lg-0"
        >
          <div class="card card-flush">
            <div class="card-body pt-5" id="kt_chat_contacts_body">
              <div
                class="scroll-y me-n5 pe-5 h-200px h-lg-auto"
                style="max-height: 500px"
              >
                <template v-for="(val, key) in chats" @key="key">
                  <a href="#" @click="setSelectedChat(val)">
                    <ChatContact
                      :contact="val"
                      :class="{
                        'active-chat':
                          selectedChat && selectedChat._id == val._id,
                      }"
                    />
                  </a>
                </template>
              </div>
            </div>
          </div>
        </div>
        <div class="flex-lg-row-fluid ms-lg-7 ms-xl-10" v-if="selectedChat">
          <div class="card" id="kt_chat_messenger">
            <div class="card-header" id="kt_chat_messenger_header">
              <div class="card-title w-100">
                <div
                  class="d-flex justify-content-between me-3 w-100 align-items-center"
                >
                  <a
                    href="#"
                    class="fs-4 fw-bold text-gray-900 text-hover-primary me-1 mb-2 lh-1"
                  >
                    {{ user().name }}
                  </a>

                  <b-dropdown
                    id="dropdown-1"
                    class="btn btn-sm btn-icon btn-bg-light btn-active-color-primary"
                    size="sm"
                    no-caret
                  >
                    <template #button-content>
                      <IconsElipsisHorizontal
                        style="transform: rotate(90deg); width: 20px"
                      />
                    </template>
                    <b-dropdown-item v-if="!selectedChat.close_chat" @click="blockUser()"
                      >Bloquear usuario</b-dropdown-item
                  this.selectedChat = null;
                    >
                    <b-dropdown-item @click="deleteChat()"
                      >Eliminar chat</b-dropdown-item
                    >
                  </b-dropdown>
                </div>
              </div>
            </div>
            <div class="card-body" id="kt_chat_messenger_body">
              <div
                class="scroll-y me-n5 pe-5 h-300px h-lg-auto"
                style="max-height: 252px"
                id="messagesContainer"
                ref="messagesContainer"
                v-scroll-bottom
              >
                <template v-for="(val, key) in selectedChat.messages">
                  <BubbleChat
                    :chat="{
                      message: val.text,
                      user: val.sender,
                    }"
                    :is-you="val.sender._id == $auth.user.id"
                  />
                </template>
              </div>
            </div>

            <div class="card-footer pt-4" id="kt_chat_messenger_footer">
                <b-alert show v-if="selectedChat.close_chat">
                    El chat esta bloqueado
                </b-alert>
              <template v-if="selectedChat.cita">
                <b-alert
                  variant="warning"
                  show
                  v-if="selectedChat && selectedChat.cita.status == 0"
                >
                  La cita fue cancelada.
                </b-alert>
                <div class="w-100" v-if="selectedChat.cita.status == 1">
                  <b-alert show v-if="selectedChat.wait != $auth.user.id">
                    Esperando respuesta ...
                  </b-alert>
                  <div
                    class="d-flex align-items-center gap-3"
                    v-if="selectedChat.wait == $auth.user.id"
                  >
                    <Button
                      :loading="loading"
                      variant="primary"
                      @click.native="confirmCita()"
                      v-if="isTeacher"
                    >
                      Aceptar solicitud
                    </Button>
                    <Button
                      :loading="loading"
                      variant="primary"
                      @click.native="dateModal = true"
                      >Modificar Fecha y hora</Button
                    >
                    <b-modal
                      v-model="dateModal"
                      hide-footer
                      title="Modificar fecha"
                    >
                      <b-form @submit.prevent="updateDate">
                        <div class="col-12">
                          <label for="">Duración</label>
                          <b-form-select
                            v-model="formDate.duration"
                            :options="time_options"
                            required
                          ></b-form-select>
                        </div>
                        <div class="col-12">
                          <label for="">Fecha</label>

                          <b-form-datepicker
                            v-model="formDate.date"
                            class="mb-2"
                            :min="min"
                          ></b-form-datepicker>
                        </div>
                        <div class="col-12">
                          <label for="">Hora</label>
                          <b-input
                            required
                            type="time"
                            v-model="formDate.hour"
                          ></b-input>
                        </div>
                        <div class="col-12 mt-3">
                          <Button :loading="loading" type="submit">
                            Enviar propuesta
                          </Button>
                        </div>
                      </b-form>
                    </b-modal>
                    <Button
                      v-if="selectedChat.messages.length > 1"
                      :loading="loading"
                      variant="danger"
                      @click.native="decline()"
                      >Rechazar solicitud</Button
                    >
                    <Button
                      v-if="isTeacher() && selectedChat.messages.length == 1"
                      :loading="loading"
                      variant="danger"
                      @click.native="declineModal = true"
                      >Rechazar solicitud</Button
                    >
                    <b-modal
                      v-model="declineModal"
                      title="Rechazar solicitud"
                      hide-footer
                    >
                      <b-form @submit.prevent="decline">
                        <div class="col-12">
                          <label for="">Motivo de rechazo</label>
                          <b-textarea
                            required
                            v-model="declineForm.txt"
                            cols="10"
                            rows="10"
                          ></b-textarea>
                        </div>
                        <div class="col-12 mt-3">
                          <Button :loading="loading" type="submit"
                            >Enviar</Button
                          >
                        </div>
                      </b-form>
                    </b-modal>
                  </div>
                </div>
                <form
                  @submit.prevent="send()"
                  v-if="
                    (selectedChat && selectedChat.cita.status == 2) ||
                    selectedChat.cita.status == '2'
                  "
                >
                  <template>
                    <!-- Dirección -->
                    <div class="col-12" v-if="!selectedChat.close_chat">
                      <b-form-checkbox v-model="form.send_location" switch>
                        Enviar ubicación
                      </b-form-checkbox>
                    </div>
                    <div class="col-12 py-6" v-if="form.send_location">
                      <div class="d-flex align-items-center gap-2">
                        <div class="flex-1 w-100">
                          <label for="">Ubicación</label>
                          <b-input v-model="form.address" disabled />
                        </div>
                        <button
                          v-b-modal
                          @click="mapaModal = true"
                          type="button"
                          class="btn btn-primary"
                        >
                          <IconsMap style="width: 25px" />
                        </button>
                      </div>

                      <b-modal
                        id="mapa-modal"
                        v-model="mapaModal"
                        title="Ubicación"
                        :hide-footer="true"
                        size="lg"
                      >
                        <div class="row">
                          <Map
                            :currentLocation="currentLocation"
                            ref="locationPicker"
                            @setLocation="updateLocation"
                          />
                        </div>
                      </b-modal>
                    </div>
                    <!-- Dirección -->
                  </template>

                  <template v-if="!selectedChat.close_chat">
                    <textarea
                      class="form-control form-control-flush mb-3"
                      rows="1"
                      placeholder="Escribe un mensaje"
                      required
                      v-model="form.text"
                    ></textarea>
                    <div class="d-flex flex-stack">
                      <Button
                        :loading="loading"
                        class="btn btn-primary"
                        type="submit"
                        >Enviar</Button
                      >
                    </div>
                  </template>
                </form>
              </template>
              <form @submit.prevent="send()" v-if="!selectedChat.cita">
                <template>
                  <!-- Dirección -->
                  <div class="col-12" v-if="!selectedChat.close_chat">
                    <b-form-checkbox v-model="form.send_location" switch>
                      Enviar ubicación
                    </b-form-checkbox>
                  </div>
                  <div class="col-12 py-6" v-if="form.send_location">
                    <div class="d-flex align-items-center gap-2">
                      <div class="flex-1 w-100">
                        <label for="">Ubicación</label>
                        <b-input v-model="form.address" disabled />
                      </div>
                      <button
                        v-b-modal
                        @click="mapaModal = true"
                        type="button"
                        class="btn btn-primary"
                      >
                        <IconsMap style="width: 25px" />
                      </button>
                    </div>

                    <b-modal
                      id="mapa-modal"
                      v-model="mapaModal"
                      title="Ubicación"
                      :hide-footer="true"
                      size="lg"
                    >
                      <div class="row">
                        <Map
                          :currentLocation="currentLocation"
                          ref="locationPicker"
                          @setLocation="updateLocation"
                        />
                      </div>
                    </b-modal>
                  </div>
                  <!-- Dirección -->
                </template>

                <template v-if="!selectedChat.close_chat">
                  <textarea
                    class="form-control form-control-flush mb-3"
                    rows="1"
                    placeholder="Escribe un mensaje"
                    required
                    v-model="form.text"
                  ></textarea>
                  <div class="d-flex flex-stack">
                    <Button
                      :loading="loading"
                      class="btn btn-primary"
                      type="submit"
                      >Enviar</Button
                    >
                  </div>
                </template>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.active-chat {
  background: #f5f8fa;
  padding: 10px;
}
</style>

<script>
import Pusher from "pusher-js";
import Swal from "sweetalert2";
import moment from "moment-timezone";

export default {
  name: "ChatComponent",
  data() {
    return {
      min: moment().format("YYYY-MM-DD"),
      chats: [],
      loading: false,
      selectedChat: null,
      dateModal: false,
      declineModal: false,
      mapaModal: false,
      declineForm: {
        address: "",
        txt: "",
      },
      currentLocation: {
        lat: 19.4326,
        lng: -99.1332,
      },
      time_options: [
        { value: null, text: "Selecciona una opción" },
        { value: "15 Minutos", text: "15 Minutos" },
        { value: "30 Minutos", text: "30 Minutos" },
        { value: "1 Hora", text: "1 Hora" },
      ],
      formDate: {
        date: "",
        hour: "",
        duration: "",
      },
      form: {
        text: "",
        address: "",
        send_location: false,
      },
      items: [
        {
          text: "Inicio",
          link: "/home",
        },
        {
          text: "Perfil",
          link: "",
        },
      ],
    };
  },
  async mounted() {
    this.load();

    var pusher = new Pusher("6a6cb0f71af6c2618230", {
      cluster: "us2",
    });

    var channel = pusher.subscribe("chat");
    let vm = this;
    channel.bind("newChat", function (data) {
      vm.updateChat(data);
    });

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(this.getLocation);
    } else {
      Swal.fire(
        "Atención",
        "La geolocalización ha sido desactivada.",
        "success"
      );
    }
  },
  methods: {
    async getLocation(position) {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`;
      const response = await fetch(url);
      const data = await response.json();
      this.form.address = data.display_name;
      this.currentLocation = { lat, lng: lon };
      this.loading = false;
    },
    updateLocation(data) {
      this.form.address = data.address;
      this.mapaModal = false;
    },
    updateChat(id) {
      try {
        this.$axios.get(`/v1/chats/${id}`).then((res) => {
          const data = res.data;
          const ch = this.chats.find((el) => el._id == data._id);

          if (this.selectedChat && this.selectedChat._id == data._id) {
            this.selectedChat = data;
          }

          if (ch) {
            ch.messages = data.messages;

            this.$nextTick(() => {
              const chatContainer = this.$refs.messagesContainer;
              if (chatContainer) {
                chatContainer.scrollTo({
                  top: chatContainer.scrollHeight,
                  behavior: "smooth",
                });
              }
            });

            return;
          }

          this.chats.push(data);

          this.$nextTick(() => {
            const chatContainer = this.$refs.messagesContainer;
            if (chatContainer) {
              chatContainer.scrollTo({
                top: chatContainer.scrollHeight,
                behavior: "smooth",
              });
            }
          });
        });
      } catch (error) {
        console.log(error);
      }
    },
    user() {
      return this.selectedChat.participants.find(
        (el) => el._id != this.$auth.user.id
      );
    },
    isTeacher() {
      if (!this.selectedChat.anuncioId) {
        return false;
      }
      return this.selectedChat.anuncioId.userId == this.$auth.user.id;
    },
    async decline() {
      const recipientId = this.selectedChat.participants.find(
        (el) => el._id !== this.$auth.user.id
      );
      this.loading = true;
      try {
        const { data } = await this.$store.dispatch("chat/decline", {
          chatId: this.selectedChat._id,
          recipientId: recipientId._id,
          ...this.declineForm,
        });
        this.declineForm.txt = "";
        this.declineModal = false;
        this.selectedChat = data;
        this.scrollChat();
        this.loading = false;
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
    async updateDate() {
      const recipientId = this.selectedChat.participants.find(
        (el) => el._id !== this.$auth.user.id
      );
      this.loading = true;
      try {
        const { data } = await this.$store.dispatch("chat/updateDate", {
          chatId: this.selectedChat._id,
          recipientId: recipientId._id,
          ...this.formDate,
        });
        this.formDate.duration = "";
        this.formDate.date = "";
        this.formDate.hour = "";
        this.dateModal = false;
        this.selectedChat = data;
        this.scrollChat();
        this.loading = false;
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
    async confirmCita() {
      const recipientId = this.selectedChat.participants.find(
        (el) => el._id !== this.$auth.user.id
      );
      this.loading = true;
      try {
        const isConfirmByAlumno = this.isTeacher();
        const { data } = await this.$store.dispatch("chat/confirmCita", {
          chatId: this.selectedChat._id,
          recipientId: recipientId._id,
          is_confirm_by_alumno: !isConfirmByAlumno,
        });
        this.form.text = "";
        this.selectedChat = data;
        this.scrollChat(), (this.loading = false);
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
    async send() {
      const recipientId = this.selectedChat.participants.find(
        (el) => el._id !== this.$auth.user.id
      );
      try {
        if (this.form.send_location && !this.form.address) {
          Swal.fire("Atención", "Escribe una dirección valida", "error");
          return;
        }
        this.loading = true;
        const { data } = await this.$store.dispatch("chat/create", {
          chatId: this.selectedChat._id,
          text: this.form.text,
          recipientId: recipientId._id,
          ...this.form,
        });
        this.form.text = "";
        this.selectedChat = data;
        this.scrollChat();
        this.loading = false;
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
    async load() {
      this.loading = true;
      try {
        const { data } = await this.$store.dispatch("chat/list");
        this.chats = data;

        this.loading = false;
      } catch (error) {
        this.loading = false;
        onsole.log(error);
      }
    },
    setSelectedChat(val) {
      this.selectedChat = val;
      this.$nextTick(() => {
        const chatContainer = this.$refs.messagesContainer;
        if (chatContainer) {
          chatContainer.scrollTo({
            top: chatContainer.scrollHeight,
            behavior: "smooth",
          });
        }
      });
    },
    async blockUser() {
      this.loading = true;
      try {
        this.selectedChat.close_chat = true;
        const { data } = await this.$store.dispatch("chat/block", {
          chatId: this.selectedChat._id,
          close_chat: true,
        });
        this.load();
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
    async deleteChat() {
      this.loading = true;

      Swal.fire({
        title: "¿Estas seguro que deseas eliminar el chat?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Si, eliminar",
      }).then(async (result) => {
        if (result.isConfirmed) {
          try {
            const { data } = await this.$store.dispatch(
              "chat/remove",
              this.selectedChat._id
            );
            this.selectedChat = null;
            this.load();
          } catch (error) {
            this.loading = false;
            console.log(error);
          }
        }
      });
    },
    scrollChat() {
      const chatContainer = this.$refs.messagesContainer;
      if (chatContainer) {
        chatContainer.scrollTo({
          top: chatContainer.scrollHeight,
          behavior: "smooth",
        });
      }
    },
  },
};
</script>
