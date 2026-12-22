<template>
  <div class="tab-pane fade show active">
    <div class="table-responsive">
      <table class="table align-middle gs-0 gy-3">
        <table class="table align-middle gs-0 gy-3">
          <thead style="border: none !important; border-color: #fff !important">
            <tr>
              <th class="p-0 w-50px"></th>
              <th class="p-0 min-w-150px"></th>
              <th class="p-0 min-w-140px"></th>
              <th class="p-0 min-w-120px"></th>
            </tr>
          </thead>
          <tbody>
            <slot></slot>
          </tbody>
        </table>
      </table>
    </div>
  </div>
</template>
