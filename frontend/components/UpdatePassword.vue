<template>
    <div>
        <div class="card-body border-top p-9">
            <FormHorizontal label="Contraseña actual">
                <div class="col-lg-12 fv-row fv-plugins-icon-container">
                    <form-group :validations="$v.form.current_password" class="form-group">
                        <div slot-scope="{ errors, invalid }">
                            <div>
                                <Input type="text" v-model="form.current_password" required />
                            </div>
                            <small class="form-text text-danger" v-for="error in errors">{{ error
                                }}</small>
                        </div>
                    </form-group>
                </div>
            </FormHorizontal>
            <FormHorizontal label="Nueva contraseña">
                <div class="col-lg-12 fv-row fv-plugins-icon-container">
                    <form-group :validations="$v.form.password" class="form-group">
                        <div slot-scope="{ errors, invalid }">
                            <div>
                                <Input type="text" v-model="form.password" required />
                            </div>
                            <small class="form-text text-danger" v-for="error in errors">{{ error
                                }}</small>
                        </div>
                    </form-group>
                </div>
            </FormHorizontal>
            <FormHorizontal label="Confirmar Nueva contraseña">
                <div class="col-lg-12 fv-row fv-plugins-icon-container">
                    <form-group :validations="$v.form.password_confirmation" class="form-group">
                        <div slot-scope="{ errors, invalid }">
                            <div>
                                <Input type="text" v-model="form.password_confirmation" required />
                            </div>
                            <small class="form-text text-danger" v-for="error in errors">{{ error
                                }}</small>
                        </div>
                    </form-group>
                </div>
            </FormHorizontal>
        </div>

        <div class="card-footer d-flex justify-content-end py-6 px-9">
            <ButtonLink link="/home"> Cancelar </ButtonLink>
            <Button type="submit" :loading="loading"> Guardar Cambios </Button>
        </div>


    </div>
</template>
