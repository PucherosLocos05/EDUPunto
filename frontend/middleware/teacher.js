export default function ({ $auth, redirect }) {
  if ($auth.user.role != "maestro") {
    return redirect('/home')
  }
}
