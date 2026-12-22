import Vue from 'vue';

Vue.directive('scroll-bottom', {
  inserted: function(el) {
    el.scrollTop = el.scrollHeight;
  },
  bind(el) {
    el.scrollTop = el.scrollHeight;
  },
  update(el) {
    el.scrollTop = el.scrollHeight;
  }
});
