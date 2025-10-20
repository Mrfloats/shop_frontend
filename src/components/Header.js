import React from 'react'
import { Route } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { LinkContainer } from 'react-router-bootstrap'
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap'
import SearchBox from './SearchBox'
import { logout } from '../actions/userActions'
import Logo from '../assets/Logo.png'

const Header = () => {
  const dispatch = useDispatch()

  const userLogin = useSelector((state) => state.userLogin)
  const { userInfo } = userLogin

  const logoutHandler = () => {
    dispatch(logout())
  }

  return (
    <header>
      <Navbar bg='dark' variant='dark' expand='lg' collapseOnSelect className='py-3'>
        <Container className='d-flex align-items-center justify-content-between'>

          {/* LOGO */}
          <LinkContainer to='/'>
            <Navbar.Brand className='d-flex align-items-center'>
              <img
                src={Logo}
                alt='Mrfloats'
                style={{
                  height: '55px',
                  width: 'auto',
                  borderRadius: '8px',
                  marginRight: '10px'
                }}
              />
            </Navbar.Brand>
          </LinkContainer>

          {/* SEARCH BOX */}
          <div className='flex-grow-1 mx-3' style={{ maxWidth: '500px' }}>
            <Route render={({ history }) => <SearchBox history={history} />} />
          </div>

          {/* CART / SIGN IN / ADMIN */}
          <Nav className='d-flex align-items-center'>
            <LinkContainer to='/cart'>
              <Nav.Link className='d-flex align-items-center'>
                <i className='fas fa-shopping-cart me-1'></i> Cart
              </Nav.Link>
            </LinkContainer>

            {userInfo ? (
              <NavDropdown title={userInfo.name} id='username'>
                <LinkContainer to='/profile'>
                  <NavDropdown.Item>Profile</NavDropdown.Item>
                </LinkContainer>
                <NavDropdown.Item onClick={logoutHandler}>
                  Logout
                </NavDropdown.Item>
              </NavDropdown>
            ) : (
              <LinkContainer to='/login'>
                <Nav.Link className='d-flex align-items-center'>
                  <i className='fas fa-user me-1'></i> Sign In
                </Nav.Link>
              </LinkContainer>
            )}

            {userInfo && userInfo.isAdmin && (
              <NavDropdown title='Admin' id='adminmenu'>
                <LinkContainer to='/admin/userlist'>
                  <NavDropdown.Item>Users</NavDropdown.Item>
                </LinkContainer>
                <LinkContainer to='/admin/productlist'>
                  <NavDropdown.Item>Products</NavDropdown.Item>
                </LinkContainer>
                <LinkContainer to='/admin/orderlist'>
                  <NavDropdown.Item>Orders</NavDropdown.Item>
                </LinkContainer>
              </NavDropdown>
            )}
          </Nav>
        </Container>
      </Navbar>
    </header>
  )
}

export default Header
