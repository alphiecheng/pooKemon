
import { Pookemon, PookemonType } from './types';

export const INITIAL_POOKEMON: Pookemon[] = [
  {
    id: '#001',
    name: 'Sploosh-mander',
    type: PookemonType.HYDRATION,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXoJQf-UmiyCC4fH1qlsMCIo6XE0aGUEzHveYCNq9ChPWYy5e3NVg8YCMHK37tGUFk4jF8DmCWEWWjEW84ntM9NySI0K29Ah6k-wGe2IF5gKh9QtcY82svB_5DMZUgvrWvWXSXSct2-xfwq_PhpTaV9aZgq2fynFkVwBLcXjOHgOwQVztBvdoW77W9l21meU8YJ-ziffv_Qx97csqI_0QskTDiytvIJz9_ZnkMNKLOzaHpVksh4jfnFwOUeFDEttCojgMjgpxsjbY',
    caught: true,
  },
  {
    id: '#002',
    name: 'Gulp-o-saur',
    type: PookemonType.FIBER,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCF72URirnOI-7hIjUhI2WviHUARszYLNXllarRm8I9qIKz4WaQkTw_zNp22-q9W8ASlNBsD7KDZzgjvGzhMTmkFHok4BtXT82wyVYfOY3-iFqyrgJx19sa-ysI8PCJ9XBILLkTvBJtrK_l2EwLPoCgqpQRgNK89O_T3WyV-qHfhRIlFPl-dYaVshyiB5tMhyYYGbZ2S5tGoO0EWUoJ45dAG3XURCFRq5Hg7DMyKb0WDlZ7VlQ5BbTdPvAZ3FReD3R-wWd470lpu0M',
    caught: true,
  },
  {
    id: '#003',
    name: 'Shadow Sprinter',
    type: PookemonType.VEGGIE,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPTCFZ6e5elbtLXKr8JCi-lxm6Aj6FPFmLBoZKlGhf_FyJb92ef7rGc9aEqncpsqaltrIilwrFhzKrS9ta1T_KTkttub_UfOYiy5k3wOFkM6Wak2KEvZIYpVkDvWFgW4JDvGPSey_01LbO0-35e5LA_ahzqOEMb87WWnzZmxx9eFZ28fW1BBk2xQuEHFTbTvRIdoGEku8tDi8ARjvd7Hwtq1M3Ag1NTKb3z_pqi-zDq8kDQbz0_2JnSNrvWSR4QhNy4vWog-D4CQ4',
    caught: false,
  },
  {
    id: '#004',
    name: 'Tummy-turt',
    type: PookemonType.PROBIOTIC,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmvpizfew3npLhMuliRey3kYVjAGVyT9sU4xTApbtfdovrgph5E3VxhlIyCs0VeY5cKceCW0W7QtGeH5LZjK6ChL22L1ooty6SMqrI-xFsRW8XTkuONv7KD4GQQov69vGSKS7uOhs-Sgs5mUR9JJh7vo68ew0g0n6SSmYmD5HFkVQBueSv0TOIQHyl_03eS2z_DwC5v51lxFTjsNjHW1g2uM9NjHdE35ZoqPJRVNvNGdP-J-IeojGYnucIHhO27XsbKuN471Enb7I',
    caught: true,
  },
  {
    id: '#005',
    name: 'Sludge-a-lot',
    type: PookemonType.VEGGIE,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzvkXfLXGbQNmIXpiS5bN2Vv4mdPpX7fZwNSm4z94qy5tx7xpY31Nw6WlNKqeM1F3u0EuV1iq0n_xEsyN4JUDxTt2yKvPfxhP3ybFgzqdg7ZK9ofPq_ae6ojvRKakGpaF9ZXIPx1LVxYkYlWY1d7Jt4FGQK-YdkMgVuRHSE4K6AyeGgnsta5zBQuLRqrLNvvwT70V5-AHo2ZWeq64gQSa1-UGuSttKthusYj86Kjv8nSug4t0cUbc_wWtCiEnA-tMVpSQKzZijlpo',
    caught: true,
  },
  {
    id: '#006',
    name: 'Fiber-Friend',
    type: PookemonType.FIBER,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtIcBjXIiuL1w8cNXq_3uEQIex6D14l-FOwcj-BPWMaOF1fmBs07Mr6LBDDEkGe2ucrQYD1VBJhLRpkUe0qwRGf0puTS6ZkvXGMKvMAghcxTtH1LxfbnExMCCZW3Hm1Q-JPoBeOI3fnOoIafl2VJzOamwZSNN4BMgnnsYzoN4RUnhVLQUO6qLAFp5rp_W3RYySyngGePOB-1iePk0tiXLOrmBzUuurOKyILJDRTTm-uGGQqS5E8sZ8DsCTPfCpomuC3OieoCDNERM',
    caught: false,
  }
];

export const BRISTOL_SCALE = [
  { id: 'rocks', label: 'Little Rocks', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxhmF6bqnOMDRh3ArK3-b2mUM3ScggKnOFV9J756BFRE8fx0ZVoxxT2vNs5PI8so1cWtteounMo1InwZ5wUY4F1H0aiDFMZKoAxyN1JgVMI2LW711QUsfhx3zz7uM6A5xF5eouFuHBtH66BVdJ05QAOlB11qQl2cvCMYRcJSerb1s3KtbKABByKVp1YdwEcpPkqxvxHPz_UnurbLpa3reuI_zIvOFLRkdLAljrt-AYVEzKRh8dLuFjtKJIxvRbkBihrJtxGLOLuRw' },
  { id: 'smooth', label: 'Super Smooth', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKRZdrEdNX_O3v914xOBbggUbi6aEOjr4JeY4IdxN5ejiEbjEa8L0CWzzxROF3CrnQ4aMAgRBhSikDeJ8oKK81fzFfriXftHazXOqOrM6l8aWRbeVGCInjOr7uWN6uzeV7IofQ0pgH2ZNFvgCKenJEHTm0inJC0RSq2Z3Lh0s-99UnHIUPEuqLRATB2XuoaYuGk4Krw_hf5C2re3nbgfcs42mYFz3-QOChR4xz3wfRlkkO43MEcF00DwkqSJ7uf7vKo7yu7kp1pAU' },
  { id: 'bumpy', label: 'Bumpy Log', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCG6D020Onz1MJcljkCQgMbYaAFPasTRpJ2s1Weq9ZovVBH9ABLoKz21COoaK6i7Br7ORxYJdl6KdQB4dbawd5b2rEF4X3tmZ9y-J_NKCHcla3B6t0EoRFOQRevP2C26rseKvnb4pZZNglpYeS_A4Ep4iLn_6RKyjdKKWHKmqb_oDYTIYUT6WSsIpSkkdnEJsMI4u-rmcEXqAksAkq3Hrbhm-TO_5Kd1CvzFrq1rg6ZA0rJlcN-f3S9ZWSR-MOJSzyX7jzfTV4Clfs' },
  { id: 'soft', label: 'Soft Clouds', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACEijFKG4KhEB3Rp4pandn4MTUXMYDKMlCpbSdO5DKCeAGG4PHh1NrPZx4pq-3RkdmLVJNCqgyk4nsggzbOgQZ_0wPdDIue_OtDyuzltquP77rvdcwUsQ5FvGe93BHl7YUlW6WJQ6x7FFFvjPc5RwJiibxlZl-nog9tmapEXkypPvgfNbYxMKd-xOuePZU7NPleGYmwF77yq9kicZuBISjKNLk4TJ2vG7sJ8oeNJ05nVZgc8CLRjXPQt8UnNpCl9N5AQZ2awLlozE' },
];
