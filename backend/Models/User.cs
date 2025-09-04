namespace PortfolioApi.Models
{
    public class User
    {
        public int Id { get; set; }
        public string Username { get; set; }
        public byte[] PasswordHash { get; set; }
        public byte[] PasswordSalt { get; set; }

        public User()
        {
            Username = string.Empty;
            PasswordHash = new byte[0];
            PasswordSalt = new byte[0];
        }
    }
}
