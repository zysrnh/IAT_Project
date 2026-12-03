@extends('layouts.admin')

@section('title', 'Ganti Password Akun')
@section('header', 'Ganti Password Akun')
@section('subheader', 'Perbarui kata sandi akun administrator Anda secara berkala demi keamanan')

@section('content')
<div class="max-w-2xl mx-auto space-y-6">
    <!-- Info Akun Aktif -->
    <div class="neu-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl bg-[#0F4C3A] text-white flex items-center justify-center font-bold text-lg font-serif shrink-0">
                {{ strtoupper(substr($user->name, 0, 1)) }}
            </div>
            <div>
                <h3 class="font-bold text-sm text-[#1B2A2F]">{{ $user->name }}</h3>
                <p class="text-xs text-[#5C6B73]">{{ $user->email }}</p>
            </div>
        </div>
        <span class="neu-inset px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0F4C3A] self-start sm:self-center">
            {{ $user->isDev() ? 'Developer / Superadmin' : 'Admin Konten' }}
        </span>
    </div>

    <!-- Form Ganti Password -->
    <form method="POST" action="{{ route('admin.account.password.update') }}" class="neu-card p-6 sm:p-8 space-y-5">
        @csrf
        @method('PUT')

        <div class="border-b border-[#E3DAC7] pb-3">
            <h4 class="font-serif font-bold text-base text-[#0F4C3A] flex items-center gap-2">
                <i class="fa-solid fa-key"></i>
                <span>Ubah Kata Sandi</span>
            </h4>
            <p class="text-[11px] text-[#5C6B73] mt-0.5">Minimal 6 karakter. Pastikan konfirmasi password sama persis.</p>
        </div>

        <div>
            <label for="current_password" class="block text-xs font-bold text-[#1B2A2F] mb-1.5">
                Password Saat Ini <span class="text-red-500">*</span>
            </label>
            <div class="relative">
                <input type="password" id="current_password" name="current_password" required autocomplete="current-password"
                       class="neu-input w-full px-3.5 py-2.5 pr-10 text-xs text-[#1B2A2F]"
                       placeholder="Masukkan password yang sekarang dipakai">
                <button type="button" onclick="togglePasswordVisibility('current_password', this)"
                        class="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C6B73] hover:text-[#0F4C3A] text-xs cursor-pointer"
                        aria-label="Tampilkan password">
                    <i class="fa-regular fa-eye"></i>
                </button>
            </div>
            @error('current_password')
                <p class="text-red-600 text-[11px] font-semibold mt-1">{{ $message }}</p>
            @enderror
        </div>

        <div>
            <label for="password" class="block text-xs font-bold text-[#1B2A2F] mb-1.5">
                Password Baru <span class="text-red-500">*</span>
            </label>
            <div class="relative">
                <input type="password" id="password" name="password" required minlength="6" autocomplete="new-password"
                       class="neu-input w-full px-3.5 py-2.5 pr-10 text-xs text-[#1B2A2F]"
                       placeholder="Minimal 6 karakter">
                <button type="button" onclick="togglePasswordVisibility('password', this)"
                        class="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C6B73] hover:text-[#0F4C3A] text-xs cursor-pointer"
                        aria-label="Tampilkan password">
                    <i class="fa-regular fa-eye"></i>
                </button>
            </div>
            @error('password')
                <p class="text-red-600 text-[11px] font-semibold mt-1">{{ $message }}</p>
            @enderror
        </div>

        <div>
            <label for="password_confirmation" class="block text-xs font-bold text-[#1B2A2F] mb-1.5">
                Konfirmasi Password Baru <span class="text-red-500">*</span>
            </label>
            <div class="relative">
                <input type="password" id="password_confirmation" name="password_confirmation" required minlength="6" autocomplete="new-password"
                       class="neu-input w-full px-3.5 py-2.5 pr-10 text-xs text-[#1B2A2F]"
                       placeholder="Ketik ulang password baru">
                <button type="button" onclick="togglePasswordVisibility('password_confirmation', this)"
                        class="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C6B73] hover:text-[#0F4C3A] text-xs cursor-pointer"
                        aria-label="Tampilkan password">
                    <i class="fa-regular fa-eye"></i>
                </button>
            </div>
        </div>

        <div class="pt-4 border-t border-[#E3DAC7] flex items-center justify-end gap-3">
            <a href="{{ route('admin.dashboard') }}" class="neu-btn px-5 py-2.5 text-xs text-[#5C6B73]">
                Kembali
            </a>
            <button type="submit" class="neu-btn-primary px-6 py-2.5 text-xs flex items-center gap-2 cursor-pointer">
                <i class="fa-solid fa-floppy-disk"></i>
                <span>Simpan Password Baru</span>
            </button>
        </div>
    </form>
</div>

@push('scripts')
<script>
    function togglePasswordVisibility(inputId, btn) {
        const input = document.getElementById(inputId);
        const icon = btn.querySelector('i');
        if (!input || !icon) return;

        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    }
</script>
@endpush
@endsection
