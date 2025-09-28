//5.

// String username = request.getParameter("username");
// String query = "SELECT * FROM users WHERE username = '" + username + "'";
// Statement stmt = connection.createStatement();
// ResultSet rs = stmt.executeQuery(query);

// The flaw is that in Line 4 the string query used can be in danger of a SQL injection attack

String query = "SELECT * FROM users WHERE username = ?";
PreparedStatement pstmt = connection.PreparedStatement(query);
pstmt.setString(1,username);
ResultSet rs= pstmt.executeQuery();