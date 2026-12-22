export default ({ app, store }, inject) => {
  inject("error", {
    sanitize(error) {
      let errors = error.response?.data?.message ?? error;

      if (error.response?.data?.errors) {
        errors = error.response?.data?.errors;
      }

      if (!!errors && errors.constructor === Array) {
        errors = errors.map(e => {

          let errorCode = e.messages[0] ?? e;
          return errorCode;
        })
      }

      return errors
    },
  });
};
