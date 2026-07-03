import { useState, type ChangeEvent, type FormEvent } from 'react';
import { toast } from 'react-toastify';
import authService from '../services/authService';
import useAuth from '../hooks/useAuth';
import { useAppDispatch } from '../redux/hooks';
import { updateUser } from '../redux/slices/authSlice';
import { placeholderImage } from '../utils/placeholder';
import { getErrorMessage } from '../utils/getErrorMessage';

const uploadsUrl = import.meta.env.VITE_UPLOADS_URL || 'http://localhost:5000';

const ProfilePage = () => {
  const { user } = useAuth();
  const dispatch = useAppDispatch();

  const [profileForm, setProfileForm] = useState({ fullname: user?.fullname ?? '', phone: user?.phone || '' });
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  if (!user) return null;

  const handleProfileSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!profileForm.fullname.trim()) {
      toast.error('Họ tên không được để trống');
      return;
    }

    setSavingProfile(true);
    try {
      const formData = new FormData();
      formData.append('fullname', profileForm.fullname);
      formData.append('phone', profileForm.phone);
      if (avatarFile) formData.append('avatar', avatarFile);

      const res = await authService.updateProfile(formData);
      dispatch(updateUser(res.data));
      toast.success('Cập nhật thông tin thành công');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Cập nhật thất bại'));
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (passwordForm.newPassword.length < 6) {
      toast.error('Mật khẩu mới tối thiểu 6 ký tự');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('Mật khẩu xác nhận không khớp');
      return;
    }

    setSavingPassword(true);
    try {
      await authService.changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      toast.success('Đổi mật khẩu thành công');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(getErrorMessage(err, 'Đổi mật khẩu thất bại'));
    } finally {
      setSavingPassword(false);
    }
  };

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    setAvatarFile(e.target.files?.[0] ?? null);
  };

  return (
    <div className="container py-4" style={{ maxWidth: 600 }}>
      <h3 className="fw-bold mb-4">Thông tin cá nhân</h3>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h6 className="fw-bold mb-3">Chỉnh sửa thông tin</h6>
          <form onSubmit={handleProfileSubmit}>
            <div className="text-center mb-3">
              <img
                src={user.avatar ? `${uploadsUrl}${user.avatar}` : placeholderImage(100, 100, 'Avatar')}
                alt="avatar"
                className="rounded-circle mb-2"
                style={{ width: 100, height: 100, objectFit: 'cover' }}
              />
              <input type="file" className="form-control" accept="image/*" onChange={handleAvatarChange} />
            </div>
            <div className="mb-3">
              <label className="form-label">Họ và tên</label>
              <input
                className="form-control"
                value={profileForm.fullname}
                onChange={(e) => setProfileForm({ ...profileForm, fullname: e.target.value })}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input className="form-control" value={user.email} disabled />
            </div>
            <div className="mb-3">
              <label className="form-label">Số điện thoại</label>
              <input
                className="form-control"
                value={profileForm.phone}
                onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={savingProfile}>
              {savingProfile ? 'Đang lưu...' : 'Lưu thay đổi'}
            </button>
          </form>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <h6 className="fw-bold mb-3">Đổi mật khẩu</h6>
          <form onSubmit={handlePasswordSubmit}>
            <div className="mb-3">
              <label className="form-label">Mật khẩu hiện tại</label>
              <input
                type="password"
                className="form-control"
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Mật khẩu mới</label>
              <input
                type="password"
                className="form-control"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Xác nhận mật khẩu mới</label>
              <input
                type="password"
                className="form-control"
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={savingPassword}>
              {savingPassword ? 'Đang xử lý...' : 'Đổi mật khẩu'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
