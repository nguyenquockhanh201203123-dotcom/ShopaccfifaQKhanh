import { useEffect, useMemo, useState } from 'react'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import IconButton from '@mui/material/IconButton'
import Link from '@mui/material/Link'
import Paper from '@mui/material/Paper'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos'

const slides = [
  {
    title: 'Khuyến mãi nạp thẻ 20%',
    description: 'Nạp thẻ Garena, nhận ưu đãi trực tiếp trong giỏ hàng.',
    color: '#0d47a1',
  },
  {
    title: 'Sự kiện rút thưởng trả sau',
    description: 'Mua acc, quay số trúng thưởng và nhận thêm quà mỗi ngày.',
    color: '#b71c1c',
  },
  {
    title: 'Flash sale Acc BP & Acc trắng',
    description: 'Hàng hiếm, giá ưu đãi chỉ còn trong hôm nay.',
    color: '#1b5e20',
  },
]

const categories = [
  {
    title: 'Acc cộng sẵn BP',
    subtitle: 'Tăng lực chiến ngay lập tức',
    color: '#f9a825',
  },
  {
    title: 'Acc Trắng thông tin',
    subtitle: 'Bảo mật cao, dễ đổi thông tin',
    color: '#ad1457',
  },
  {
    title: 'Vòng quay may mắn',
    subtitle: 'Quà tặng độc quyền mỗi lượt quay',
    color: '#1565c0',
  },
  {
    title: 'Nạp thẻ Garena',
    subtitle: 'Nhanh chóng, an toàn, nhận quà ngay',
    color: '#c62828',
  },
]

const theme = createTheme({
  palette: {
    primary: {
      main: '#0b5072',
    },
    secondary: {
      main: '#f50057',
    },
  },
  typography: {
    fontFamily: 'Inter, Arial, sans-serif',
  },
})

function App() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [])

  const slide = useMemo(() => slides[activeSlide], [activeSlide])

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ bgcolor: 'background.default', color: 'text.primary' }}>
        <AppBar position="sticky" color="primary" elevation={3}>
          <Container maxWidth="lg">
            <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ width: 40, height: 40, bgcolor: '#fff', borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'primary.main', fontWeight: 700 }}>
                  4
                </Box>
                <Typography variant="h6" component="div" sx={{ fontWeight: 700 }}>
                  Shop FIFA
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
                {['Trang chủ', 'Nạp tiền', 'Tin tức', 'Acc chứa BP'].map((item) => (
                  <Link key={item} href="#" color="inherit" underline="none" sx={{ fontWeight: 500, '&:hover': { color: 'secondary.main' } }}>
                    {item}
                  </Link>
                ))}
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                <Chip label="Số dư: 1.250.000đ" color="secondary" size="small" sx={{ color: '#fff' }} />
                <Button color="inherit">Đăng nhập</Button>
                <Button variant="contained" color="secondary">Đăng ký</Button>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>

        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Box component="section" sx={{ mb: 4 }}>
            <Paper elevation={4} sx={{ position: 'relative', overflow: 'hidden', borderRadius: 3, minHeight: 260, display: 'flex', alignItems: 'center', p: 4, bgcolor: slide.color, color: '#fff' }}>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h4" fontWeight={800} gutterBottom>
                  {slide.title}
                </Typography>
                <Typography variant="body1" sx={{ maxWidth: 520, mb: 3 }}>
                  {slide.description}
                </Typography>
                <Button variant="contained" color="secondary" size="large">
                  Xem ngay
                </Button>
              </Box>
              <Box sx={{ minWidth: 160, textAlign: 'center' }}>
                <Typography variant="caption" sx={{ display: 'block', mb: 1 }}>Slide {activeSlide + 1}/{slides.length}</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                  <IconButton onClick={() => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)} sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}>
                    <ArrowBackIosNewIcon fontSize="small" />
                  </IconButton>
                  <IconButton onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)} sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}>
                    <ArrowForwardIosIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
            </Paper>
          </Box>

          <Box component="section" className="marquee-box" sx={{ mb: 4, bgcolor: '#121212', color: '#fff', py: 1.5, px: 2, borderRadius: 2, overflow: 'hidden' }}>
            <Box className="marquee-content">
              <Typography component="span" sx={{ mr: 6 }}>
                Đã có 1200 acc bán thành công hôm nay
              </Typography>
              <Typography component="span" sx={{ mr: 6 }}>
                Khách hàng mới nhận ưu đãi 10%
              </Typography>
              <Typography component="span" sx={{ mr: 6 }}>
                Nạp thẻ Garena nhận quà liền tay
              </Typography>
              <Typography component="span" sx={{ mr: 6 }}>
                Shop hoạt động tự động 24/7, giao acc ngay
              </Typography>
            </Box>
          </Box>

          <Box component="section" sx={{ mb: 6 }}>
            <Typography variant="h5" fontWeight={700} gutterBottom>
              Danh mục sản phẩm
            </Typography>
            <Grid container spacing={3}>
              {categories.map((item) => (
                <Grid item xs={12} sm={6} md={3} key={item.title}>
                  <Paper elevation={3} sx={{ p: 3, borderRadius: 3, minHeight: 180, bgcolor: '#fff', borderTop: `4px solid ${item.color}` }}>
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      {item.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                      {item.subtitle}
                    </Typography>
                    <Button variant="outlined" size="small" color="primary">
                      Xem chi tiết
                    </Button>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box component="footer" sx={{ py: 4, bgcolor: '#f8f9fa', borderRadius: 3, px: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  Liên hệ
                </Typography>
                <Typography>- Zalo: 081.888.0000</Typography>
                <Typography>- Facebook: fb.com/shopfifa</Typography>
                <Typography>- Hỗ trợ 24/7</Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  Điều khoản mua hàng
                </Typography>
                <Typography>Thanh toán an toàn, giao dịch nhanh chóng.</Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  Chính sách bảo hành
                </Typography>
                <Typography>Hỗ trợ đổi trả nếu acc lỗi hoặc không vào được.</Typography>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  )
}

export default App
